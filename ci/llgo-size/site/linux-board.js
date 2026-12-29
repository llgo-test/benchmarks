async function loadLinuxBoard(track, measure, configs) {
  const [catalog, size, wall, cpu] = await readBoardDatasets(track, "linux", {
    [measure.toLowerCase()]: "B", wall: "ns", cpu: "ns",
  });
  const benchmarkNames = [...new Set(size.series.map(label => label.split(".")[0]))];
  if (!benchmarkNames.every(name => /^[A-Za-z0-9_]+$/.test(name))) {
    throw new Error("Invalid Board benchmark catalog");
  }
  const columns = benchmarkNames.flatMap(name => configs.map(config => name + "." + config));
  const getSize = boardMetric(size, columns), getWall = boardMetric(wall, columns), getCPU = boardMetric(cpu, columns);
  const history = boardHistory(track, catalog, entry => {
    const {names, paired, revision} = entry.meta;
    // Legacy runs have no revision on any point. boardMetric checks every
    // selected metric against this catalog entry, including during upgrades.
    if ((revision !== undefined && !/^[a-f0-9]{64}$/.test(revision)) ||
        !Array.isArray(names) || !names.length || entry.y[0] !== names.length ||
        new Set(names).size !== names.length || !names.every(name => benchmarkNames.includes(name)) ||
        typeof paired !== "boolean") {
      throw new Error("Invalid Board run");
    }
    const bytes = getSize(entry), wallNs = getWall(entry), cpuNs = getCPU(entry);
    const benchmarks = names.map(name => {
      const sizes = {}, buildTimes = {};
      for (const config of configs) {
        const label = name + "." + config;
        sizes[config] = bytes(label);
        buildTimes[config] = {wallNs: wallNs(label), cpuNs: cpuNs(label)};
      }
      return {name, sizes: {[measure]: sizes}, buildTimes};
    });
    return {sizeProtocol: paired, benchmarks};
  });
  history.index.benchmarkNames = benchmarkNames;
  return history;
}
