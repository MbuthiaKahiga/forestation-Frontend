import { useMemo } from "react";
import { Card, Col, Row, Select, Typography } from "antd";
import LossPeriodBarChart from "./lossPeriodBarChart";
import { useForestLossAreaPeriod } from "../../Hook/useForestLossAreaPeriod";

type AreaScope = "county" | "region";

const { Text, Title } = Typography;

export default function AreaLossPeriodSection({
  threshold,
  mode,
  minYear = 2001,
  maxYear = 2024,
}: {
  threshold: number;
  mode: "ha" | "pct";
  minYear?: number;
  maxYear?: number;
}) {
  const {
    scope,
    setScope,
    counties,
    regions,
    countyCode,
    setCountyCode,
    regionId,
    setRegionId,
    periodStartYear,
    setPeriodStartYear,
    periodEndYear,
    setPeriodEndYear,
    yearOptions,
    rows,
    loading,
    areasLoading,
    error,
  } = useForestLossAreaPeriod({
    threshold,
    startYear: minYear,
    endYear: maxYear,
    source: "HANSEN",
  });

  const selectedAreaLabel = useMemo(() => {
    return scope === "county"
      ? counties.find((c) => c.county_code === countyCode)?.county_name || "Selected county"
      : regions.find((r) => r.region_id === regionId)?.region_name || "Selected region";
  }, [scope, counties, countyCode, regions, regionId]);

  const rangeError =
    periodStartYear > periodEndYear ? "Start year cannot be greater than end year" : null;

  const filterCardStyle: React.CSSProperties = {
    borderRadius: 12,
    border: "1px solid #d9ead9",
    boxShadow: "0 1px 4px rgba(46,125,50,0.06)",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: 8,
    fontSize: 13,
    fontWeight: 600,
    color: "#2E7D32",
  };

  return (
    <Card
      style={{
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid #ddd",
      }}
      styles={{ body: { padding: 16 } }}
    >
      <Title level={4} style={{ marginTop: 0, marginBottom: 16 }}>
        Forest Loss by {scope === "county" ? "County" : "Region"} (
        {mode === "ha" ? "Loss ha" : "Loss %"})
      </Title>

      <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} md={6}>
          <Card size="small" style={filterCardStyle} styles={{ body: { padding: 12 } }}>
            <Text style={labelStyle}>Type</Text>
            <Select
              value={scope}
              onChange={(value) => setScope(value as AreaScope)}
              disabled={areasLoading}
              style={{ width: "100%" }}
              options={[
                { value: "county", label: "County" },
                { value: "region", label: "Region" },
              ]}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card size="small" style={filterCardStyle} styles={{ body: { padding: 12 } }}>
            <Text style={labelStyle}>{scope === "county" ? "County" : "Region"}</Text>
            {scope === "county" ? (
              <Select
                value={countyCode ?? undefined}
                onChange={(value) => setCountyCode(value ?? null)}
                disabled={areasLoading || counties.length === 0}
                style={{ width: "100%" }}
                options={counties.map((county) => ({
                  value: county.county_code,
                  label: county.county_name,
                }))}
                showSearch
                optionFilterProp="label"
                placeholder="Select county"
              />
            ) : (
              <Select
                value={regionId ?? undefined}
                onChange={(value) => setRegionId(value ?? null)}
                disabled={areasLoading || regions.length === 0}
                style={{ width: "100%" }}
                options={regions.map((region) => ({
                  value: region.region_id,
                  label: region.region_name,
                }))}
                showSearch
                optionFilterProp="label"
                placeholder="Select region"
              />
            )}
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card size="small" style={filterCardStyle} styles={{ body: { padding: 12 } }}>
            <Text style={labelStyle}>Start Year</Text>
            <Select
              value={periodStartYear}
              onChange={(value) => setPeriodStartYear(value)}
              style={{ width: "100%" }}
              options={yearOptions.map((year) => ({
                value: year,
                label: year,
              }))}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card size="small" style={filterCardStyle} styles={{ body: { padding: 12 } }}>
            <Text style={labelStyle}>End Year</Text>
            <Select
              value={periodEndYear}
              onChange={(value) => setPeriodEndYear(value)}
              style={{ width: "100%" }}
              options={yearOptions.map((year) => ({
                value: year,
                label: year,
              }))}
            />
          </Card>
        </Col>
      </Row>

      <Card
        size="small"
        style={{
          marginBottom: 16,
          borderRadius: 12,
          border: "1px solid #d9ead9",
          background: "#f6fbf6",
        }}
        styles={{ body: { padding: "10px 12px" } }}
      >
        <Text strong style={{ color: "#2E7D32" }}>
          Selected:
        </Text>{" "}
        <Text style={{ color: "#555" }}>
          {selectedAreaLabel} ({periodStartYear} - {periodEndYear})
        </Text>
      </Card>

      {areasLoading && <div>Loading area options...</div>}
      {loading && <div>Loading chart...</div>}
      {(error || rangeError) && (
        <div style={{ color: "crimson", marginBottom: 8 }}>{error || rangeError}</div>
      )}

      {!loading && !areasLoading && !error && !rangeError && (
        <div
          style={{
            width: "100%",
            maxWidth: "100%",
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          <LossPeriodBarChart data={rows} mode={mode} />
        </div>
      )}
    </Card>
  );
}