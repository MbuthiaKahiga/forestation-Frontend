scripts
COUNTY Hansen CSV (2003–2014)

var gfc = ee.Image("UMD/hansen/global_forest_change_2024_v1_12");
var tc2000 = gfc.select("treecover2000");
var loss = gfc.select("loss");
var lossYear = gfc.select("lossyear"); // 1..24 => 2001..2024

var counties = ee.FeatureCollection("FAO/GAUL/2015/level2")
  .filter(ee.Filter.eq("ADM0_NAME", "Kenya"))
  .map(function(f){
    return ee.Feature(f.geometry(), {
      county_id: ee.String(f.get("ADM2_CODE")),
      county_name: f.get("ADM2_NAME"),
      region_id: ee.String(f.get("ADM1_CODE")),
      region_name: ee.String(f.get("ADM1_NAME"))
    });
  });

var treecoverThreshold = 30;
var forest2000 = tc2000.gte(treecoverThreshold);

var ha = ee.Image.pixelArea().multiply(0.0001);
var scale = 30;
var tileScale = 8;

var startYear = 2003;
var endYear = 2014;

var out = ee.FeatureCollection([]);

for (var y = startYear; y <= endYear; y++) {
  var idx = ee.Number(y).subtract(2000); // 2003->3 etc.

  var lossY = loss.eq(1)
    .and(lossYear.eq(idx))
    .and(forest2000)
    .selfMask()
    .multiply(ha)
    .rename("loss_ha");

  var byCounty = lossY.reduceRegions({
    collection: counties,
    reducer: ee.Reducer.sum().setOutputs(["loss_ha"]),
    scale: scale,
    tileScale: tileScale
  }).map(function(f){
    var d = ee.Dictionary(f.toDictionary());
    return ee.Feature(null, {
      county_id: d.get("county_id"),
      county_name: d.get("county_name"),
      region_id: d.get("region_id"),
      region_name: d.get("region_name"),
      year: y,
      loss_ha: ee.Number(d.get("loss_ha", 0))
    });
  });

  out = out.merge(byCounty);
}

Export.table.toDrive({
  collection: out,
  description: "KE_GAUL2_county_year_loss_HANSEN_2003_2014",
  fileFormat: "CSV"
});
