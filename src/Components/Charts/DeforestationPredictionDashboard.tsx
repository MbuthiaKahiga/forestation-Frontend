import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Card,
  Col,
  Empty,
  Row,
  Select,
  Space,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import NationalForestLossChart from "../NationalForestLossChart";
import MultiAreaForecastChart from "./MultiAreaForecastChart";
import { useManyForecasts } from "../../Hook/useManyForecasts";
import { usePredictions } from "../../Hook/usePredictions";
import { usePredictionAreas } from "../../Hook/usePredictionArea";

const { Title, Paragraph, Text } = Typography;

type AreaType = "region" | "county";

interface NationalRow {
  key: string;
  year: number;
  predictedLoss: number;
  annualChange: number | null;
  annualChangePct: number | null;
}

type AreaTableRow = {
  key: string;
  areaId: number;
  areaName: string;
  firstYearValue: number | null;
  lastYearValue: number | null;
  absoluteChange: number | null;
  direction: "Rising" | "Declining" | "Stable";
  [key: string]: string | number | null;
};

const formatHa = (value?: number | null) => {
  if (value == null || Number.isNaN(value)) return "—";
  return `${Number(value).toLocaleString()} ha`;
};

const formatPct = (value?: number | null) => {
  if (value == null || Number.isNaN(value)) return "—";
  return `${value.toFixed(1)}%`;
};

const DeforestationPredictionDashboard: React.FC = () => {
  const [areaType, setAreaType] = useState<AreaType>("region");
  const [selectedAreaId, setSelectedAreaId] = useState<number | "all">("all");

  useEffect(() => {
    setSelectedAreaId("all");
  }, [areaType]);

  const {
    regions,
    counties,
    loading: areasLoading,
    error: areasError,
  } = usePredictionAreas();

  const {
    data: nationalPredictions,
    loading: nationalLoading,
    error: nationalError,
  } = usePredictions();

  const activeAreaId = selectedAreaId === "all" ? null : selectedAreaId;
  const areaOptions = areaType === "region" ? regions : counties;

  const {
    data: areaForecastData,
    loading: areaLoading,
    error: areaError,
  } = useManyForecasts({
    areaType,
    source: "HANSEN",
    years: 5,
    areaId: activeAreaId,
  });

  const selectedAreaName =
    selectedAreaId === "all"
      ? areaType === "region"
        ? "All regions"
        : "All counties"
      : areaOptions.find((item) => item.id === selectedAreaId)?.name ??
        (areaType === "region" ? "Selected region" : "Selected county");

  const nationalRows: NationalRow[] = useMemo(() => {
    if (!nationalPredictions?.length) return [];

    return nationalPredictions.map((item, index) => {
      const previous = index > 0 ? nationalPredictions[index - 1] : null;
      const annualChange =
        previous != null ? item.predicted_loss - previous.predicted_loss : null;
      const annualChangePct =
        previous != null && previous.predicted_loss !== 0
          ? (annualChange! / previous.predicted_loss) * 100
          : null;

      return {
        key: String(item.year),
        year: item.year,
        predictedLoss: item.predicted_loss,
        annualChange,
        annualChangePct,
      };
    });
  }, [nationalPredictions]);

  const forecastYears: string[] = useMemo(() => {
    if (!areaForecastData?.series?.length) return [];

    return Array.from(
      new Set(
        areaForecastData.series.flatMap((series) =>
          series.forecast.map((point) => String(point.year))
        )
      )
    ).sort();
  }, [areaForecastData]);

  const areaTableRows: AreaTableRow[] = useMemo(() => {
    if (!areaForecastData?.series?.length) return [];

    return areaForecastData.series
      .map((series) => {
        const row: AreaTableRow = {
          key: `${series.areaId}`,
          areaId: series.areaId,
          areaName: series.areaName,
          firstYearValue: null,
          lastYearValue: null,
          absoluteChange: null,
          direction: "Stable",
        };

        const orderedForecast = [...series.forecast].sort((a, b) => a.year - b.year);

        orderedForecast.forEach((point) => {
          row[String(point.year)] = point.loss_ha;
        });

        const firstValue = orderedForecast[0]?.loss_ha ?? null;
        const lastValue = orderedForecast[orderedForecast.length - 1]?.loss_ha ?? null;

        row.firstYearValue = firstValue;
        row.lastYearValue = lastValue;
        row.absoluteChange =
          firstValue != null && lastValue != null ? lastValue - firstValue : null;

        if (row.absoluteChange != null) {
          if (row.absoluteChange > 0) row.direction = "Rising";
          else if (row.absoluteChange < 0) row.direction = "Declining";
          else row.direction = "Stable";
        }

        return row;
      })
      .sort((a, b) => a.areaName.localeCompare(b.areaName));
  }, [areaForecastData]);

  const latestNationalValue =
    nationalRows.length > 0 ? nationalRows[nationalRows.length - 1].predictedLoss : null;

  const nationalGrowth =
    nationalRows.length > 1
      ? nationalRows[nationalRows.length - 1].predictedLoss - nationalRows[0].predictedLoss
      : null;

  const nationalColumns: ColumnsType<NationalRow> = [
    {
      title: "Year",
      dataIndex: "year",
      key: "year",
      width: 120,
    },
    {
      title: "Predicted loss",
      dataIndex: "predictedLoss",
      key: "predictedLoss",
      render: (value: number) => formatHa(value),
    },
    {
      title: "Annual change",
      dataIndex: "annualChange",
      key: "annualChange",
      render: (value: number | null) => {
        if (value == null) return "—";
        const color = value > 0 ? "red" : value < 0 ? "green" : "default";
        return <Tag color={color}>{formatHa(value)}</Tag>;
      },
    },
    {
      title: "Annual change %",
      dataIndex: "annualChangePct",
      key: "annualChangePct",
      render: (value: number | null) => {
        if (value == null) return "—";
        const color = value > 0 ? "red" : value < 0 ? "green" : "default";
        return <Tag color={color}>{formatPct(value)}</Tag>;
      },
    },
  ];

  const areaColumns: ColumnsType<AreaTableRow> = useMemo(() => {
    const yearColumns: ColumnsType<AreaTableRow> = forecastYears.map((year) => ({
      title: year,
      dataIndex: year,
      key: year,
      align: "right",
      render: (value: number | null) => formatHa(value),
    }));

    return [
      {
        title: areaType === "region" ? "Region" : "County",
        dataIndex: "areaName",
        key: "areaName",
        fixed: "left",
        width: 180,
        render: (value: string) => <Text strong>{value}</Text>,
      },
      ...yearColumns,
      {
        title: "Change",
        dataIndex: "absoluteChange",
        key: "absoluteChange",
        align: "right",
        render: (value: number | null) => {
          if (value == null) return "—";
          const color = value > 0 ? "red" : value < 0 ? "green" : "default";
          return <Tag color={color}>{formatHa(value)}</Tag>;
        },
      },
      {
        title: "Direction",
        dataIndex: "direction",
        key: "direction",
        width: 120,
        render: (value: AreaTableRow["direction"]) => {
          const color =
            value === "Rising" ? "red" : value === "Declining" ? "green" : "default";
          return <Tag color={color}>{value}</Tag>;
        },
      },
    ];
  }, [forecastYears, areaType]);

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 md:p-8 shadow-sm">
        <Space direction="vertical" size={8} style={{ width: "100%" }}>
          <Tag color="green" style={{ width: "fit-content" }}>
            Deforestation prediction dashboard
          </Tag>

          <Title level={2} style={{ margin: 0 }}>
            Forest loss prediction and forecast overview
          </Title>

          <Paragraph style={{ marginBottom: 0, color: "#475569", maxWidth: 900 }}>
            This dashboard combines national forest loss predictions with a selectable
            region or county forecast explorer. Choose all areas for a broad view or
            select one specific region or county for focused analysis.
          </Paragraph>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card bordered={false} className="shadow-sm rounded-2xl">
            <Statistic
              title="Latest national prediction"
              value={latestNationalValue ?? 0}
              formatter={(value) => formatHa(Number(value))}
            />
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card bordered={false} className="shadow-sm rounded-2xl">
            <Statistic
              title="National change across horizon"
              value={nationalGrowth ?? 0}
              formatter={(value) => formatHa(Number(value))}
            />
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card bordered={false} className="shadow-sm rounded-2xl">
            <Statistic
              title="Rows loaded"
              value={areaTableRows.length}
              suffix={areaType === "region" ? "areas" : "areas"}
            />
          </Card>
        </Col>
      </Row>

      <Card
        title="National prediction"
        bordered={false}
        className="shadow-sm rounded-2xl"
        extra={<Tag color="blue">Kenya</Tag>}
      >
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          {nationalError ? (
            <Alert type="error" message={nationalError} showIcon />
          ) : nationalLoading ? (
            <div className="flex min-h-[220px] items-center justify-center">
              <Spin />
            </div>
          ) : (
            <>
              <Paragraph style={{ marginBottom: 0, color: "#475569" }}>
                National predicted forest loss values by year.
              </Paragraph>

              <NationalForestLossChart />

              <Table<NationalRow>
                rowKey="key"
                columns={nationalColumns}
                dataSource={nationalRows}
                pagination={false}
                bordered
                size="middle"
                scroll={{ x: 720 }}
              />
            </>
          )}
        </Space>
      </Card>

      <Card
        title="Forecast explorer"
        bordered={false}
        className="shadow-sm rounded-2xl"
      >
        <Space direction="vertical" size={20} style={{ width: "100%" }}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={10} lg={8}>
              <div>
                <Text strong style={{ display: "block", marginBottom: 8 }}>
                  Forecast level
                </Text>
                <Select<AreaType>
                  value={areaType}
                  onChange={(value) => setAreaType(value)}
                  style={{ width: "100%" }}
                  options={[
                    { value: "region", label: "Region" },
                    { value: "county", label: "County" },
                  ]}
                />
              </div>
            </Col>

            <Col xs={24} md={14} lg={10}>
              <div>
                <Text strong style={{ display: "block", marginBottom: 8 }}>
                  Specific {areaType}
                </Text>

                <Select<number | "all">
                  showSearch
                  value={selectedAreaId}
                  style={{ width: "100%" }}
                  loading={areasLoading}
                  optionFilterProp="label"
                  onChange={(value) => setSelectedAreaId(value)}
                  options={[
                    {
                      value: "all",
                      label: areaType === "region" ? "All regions" : "All counties",
                    },
                    ...areaOptions.map((item) => ({
                      value: item.id,
                      label: item.name,
                    })),
                  ]}
                />
              </div>
            </Col>

            <Col xs={24} lg={6}>
              <Card size="small" bordered style={{ background: "#f8fafc", height: "100%" }}>
                <Space direction="vertical" size={4}>
                  <Text type="secondary">Current filter</Text>
                  <Text strong>{selectedAreaName}</Text>
                  <Tag color={areaType === "region" ? "purple" : "geekblue"}>
                    {areaType === "region" ? "Region forecast" : "County forecast"}
                  </Tag>
                </Space>
              </Card>
            </Col>
          </Row>

          {areasError && <Alert type="error" message={areasError} showIcon />}
          {areaError && <Alert type="error" message={areaError} showIcon />}

          {areaLoading ? (
            <div className="flex min-h-[260px] items-center justify-center">
              <Spin />
            </div>
          ) : !areaForecastData || !areaForecastData.series.length ? (
            <Empty description="No forecast data available for this selection." />
          ) : (
            <>
              <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                  <Card size="small" bordered style={{ background: "#f8fafc" }}>
                    <Statistic
                      title={areaType === "region" ? "Regions shown" : "Counties shown"}
                      value={areaForecastData.series.length}
                    />
                  </Card>
                </Col>

                <Col xs={24} md={8}>
                  <Card size="small" bordered style={{ background: "#f8fafc" }}>
                    <Statistic
                      title="Forecast horizon"
                      value={forecastYears.length}
                      suffix="years"
                    />
                  </Card>
                </Col>

                <Col xs={24} md={8}>
                  <Card size="small" bordered style={{ background: "#f8fafc" }}>
                    <Statistic title="Source" value={areaForecastData.source} />
                  </Card>
                </Col>
              </Row>

              {/* <MultiAreaForecastChart
                areaType={areaType}
                areaId={activeAreaId}
                title={
                  activeAreaId
                    ? `${selectedAreaName} forest loss forecast`
                    : areaType === "region"
                    ? "Regional forest loss forecast"
                    : "County forest loss forecast"
                }
                description={
                  activeAreaId
                    ? `Projected forest loss values for ${selectedAreaName}.`
                    : areaType === "region"
                    ? "Projected forest loss trends across all regions."
                    : "Projected forest loss trends across all counties."
                }
                source="HANSEN"
                years={5}
                height={areaType === "region" ? 470 : 540}
              /> */}

              <Table<AreaTableRow>
                rowKey="key"
                columns={areaColumns}
                dataSource={areaTableRows}
                bordered
                size="middle"
                pagination={{
                  pageSize: areaType === "region" ? 10 : 12,
                  showSizeChanger: false,
                }}
                scroll={{ x: 1100 }}
              />
            </>
          )}
        </Space>
      </Card>
    </section>
  );
};

export default DeforestationPredictionDashboard;