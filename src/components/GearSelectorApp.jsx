import { useState, useMemo } from 'react';
import { Search, Filter, Plus, X, Trash2 } from 'lucide-react';

// Gear Data Module - Centralized data store
const GEAR_DATA = {
  IBA42: [[90,7.62,1.82,183.8,373,'-',1814],[90,10.62,1.31,131.8,355,'-',2027],[90,12.95,1.07,108.1,406,'-',2165],[90,14.46,0.96,96.8,443,'-',2246],[120,16.47,1.12,85.0,579,'-',2346],[120,22.97,0.81,60.9,355,'-',2621],[120,28.00,0.66,50.0,406,'-',2800],[120,31.27,0.59,44.8,443,'-',2905],[120,33.78,0.55,41.4,458,'-',2981],[120,47.12,0.39,29.7,355,'-',3331],[120,57.43,0.32,24.4,406,'-',3558],[110,64.13,0.26,21.8,406,'-',3691],[110,78.17,0.22,17.9,406,'-',3943]],
  IBA52: [[160,7.91,3.12,176.9,373,'-',1969],[160,9.46,2.61,148.0,414,'-',2090],[160,11.57,2.13,121.0,405,'-',2235],[160,14.63,1.69,95.7,392,'-',2416],[200,17.11,1.80,81.8,529,'-',2546],[200,20.46,1.51,68.4,414,'-',2702],[200,25.03,1.23,55.9,405,'-',2890],[200,31.63,0.98,44.3,392,'-',3124],[200,35.10,0.88,39.9,446,'-',3235],[200,41.97,0.74,33.4,414,'-',3433],[220,51.34,0.66,27.3,445,'-',3672],[200,64.87,0.48,21.6,356,'-',3970],[200,79.07,0.39,17.7,406,'-',4000]],
  IBA53: [[220,73.70,0.49,19.0,472,'-',4000],[220,93.33,0.38,15.0,472,'-',4000],[220,111.61,0.32,12.5,472,'-',4000],[220,136.53,0.26,10.2,472,'-',4000],[220,172.53,0.21,8.1,472,'-',4000],[220,197.11,0.18,7.1,472,'-',4000],[220,249.08,0.14,5.6,472,'-',4000],[220,271.16,0.13,5.2,472,'-',4000],[220,342.65,0.10,4.1,472,'-',4000]],
  IBA72: [[350,8.36,6.46,167.5,664,5079,2540],[350,10.06,5.37,139.2,685,5403,2701],[350,12.44,4.34,112.5,667,5800,2900],[420,14.91,4.35,93.9,826,6160,3080],[420,17.94,3.61,78.0,685,6552,3276],[420,22.19,2.92,63.1,667,7033,3517],[420,27.45,2.36,51.0,667,7550,3775],[420,33.04,1.96,42.4,685,8031,4016],[400,40.87,1.51,34.2,635,8621,4311],[350,45.64,1.18,30.7,646,8944,4472],[350,54.94,0.98,25.5,685,9515,4757],[350,67.96,0.79,20.6,667,10000,5107]],
  IBA73: [[450,43.89,1.67,31.9,330,8828,4414],[450,52.83,1.39,26.5,411,9391,4696],[450,65.35,1.12,21.4,400,10000,5041],[450,80.83,0.91,17.3,400,10000,5411],[450,97.29,0.75,14.4,411,10000,5500],[450,120.34,0.61,11.6,400,10000,5500],[450,149.73,0.49,9.3,398,10000,5500],[450,180.23,0.41,7.8,411,10000,5500],[450,222.93,0.33,6.3,400,10000,5500],[450,260.20,0.28,5.4,424,10000,5500],[450,321.85,0.23,4.3,400,10000,5500],[450,357.95,0.20,3.9,445,10000,5500],[450,442.76,0.17,3.2,400,10000,5500]],
  IB063: [[290,5.71,8.27,245.0,314,7034,2010],[340,6.88,8.05,203.5,337,7335,2096],[350,7.32,7.79,191.2,365,7475,2136],[460,9.16,8.18,152.8,323,7673,2192],[520,10.26,8.25,136.4,315,7774,2221],[540,11.03,7.98,127.0,345,7927,2265],[580,12.35,7.65,113.3,380,8142,2326],[590,13.15,7.31,106.5,416,8322,2378],[590,15.18,6.33,92.3,519,8853,2529],[600,17.00,5.75,82.3,581,9248,2642],[600,22.39,4.36,62.5,728,10385,2967],[600,26.09,3.75,53.7,794,11063,3161],[600,28.03,3.49,49.9,821,11393,3255],[600,33.43,2.92,41.9,881,12000,3496],[600,38.58,2.53,36.3,922,12000,3703],[600,43.22,2.26,32.4,951,12000,3874],[600,50.81,1.92,27.6,987,12000,4129],[600,56.93,1.72,24.6,1009,12000,4316],[600,69.16,1.41,20.2,1041,12000,4654],[600,77.48,1.26,18.1,1057,12000,4861],[600,90.33,1.08,15.5,1076,12000,5154],[600,101.20,0.97,13.8,1089,12000,5380],[600,111.74,0.87,12.5,1098,12000,5585],[600,124.20,0.79,11.3,1108,12000,5811],[600,139.15,0.70,10.1,1116,12000,6062],[600,157.42,0.62,8.9,1125,12000,6346]],
  IB083: [[500,7.81,10.43,179.3,1685,11980,3423],[600,8.62,11.33,162.4,1571,12040,3440],[650,10.49,10.09,133.4,1728,12807,3659],[750,11.59,10.54,120.8,1671,12915,3690],[810,14.43,9.14,97.0,1847,13870,3963],[850,16.60,8.34,84.4,1948,14518,4148],[850,18.32,7.56,76.4,2047,15115,4319],[850,22.82,6.07,61.4,2235,16508,4717],[850,26.71,5.18,52.4,2346,17573,5021],[850,29.50,4.69,47.5,2408,18000,5220],[850,31.80,4.35,44.0,2451,18000,5376],[850,34.49,4.01,40.6,2494,18000,5549],[850,39.60,3.50,35.4,2500,18000,5853],[850,42.95,3.22,32.6,2500,18000,6039],[850,45.44,3.05,30.8,2500,18000,6171],[850,51.19,2.70,27.4,2500,18000,6458],[850,55.52,2.49,25.2,2500,18000,6660],[850,59.96,2.31,23.4,2500,18000,6856],[850,63.74,2.17,22.0,2500,18000,7016],[850,69.14,2.00,20.2,2500,18000,7234],[850,73.14,1.89,19.1,2500,18000,7388],[850,80.76,1.71,17.3,2500,18000,7666],[850,92.19,1.50,15.2,2500,18000,8052],[850,100.57,1.38,13.9,2500,18000,8315],[850,105.29,1.32,13.3,2500,18000,8457],[850,116.25,1.19,12.0,2500,18000,8771],[850,126.76,1.09,11.0,2500,18000,9053],[850,144.77,0.96,9.7,2500,18000,9503]],
  IB103: [[800,8.13,16.03,172.3,1078,14868,4248],[900,8.97,16.35,156.1,1041,15147,4328],[1000,10.92,14.92,128.2,1211,16052,4586],[1000,12.05,13.52,116.2,1377,16676,4765],[1200,14.99,13.04,93.4,1433,17560,5017],[1400,17.27,13.20,81.1,1414,17992,5141],[1400,19.06,11.97,73.5,1561,18718,5348],[1400,23.70,9.62,59.1,1839,20415,5833],[1500,26.51,9.22,52.8,1887,21050,6014],[1600,30.55,8.53,45.8,1969,21978,6279],[1700,33.07,8.37,42.3,1987,22000,6398],[1700,35.87,7.72,39.0,2065,22000,6610],[1700,41.12,6.73,34.0,2182,22000,6979],[1700,44.61,6.21,31.4,2244,22000,7207],[1700,47.28,5.86,29.6,2286,22000,7374],[1700,50.24,5.51,27.9,2327,22000,7552],[1700,53.02,5.22,26.4,2361,22000,7712],[1700,58.50,4.73,23.9,2419,22000,8013],[1700,64.89,4.27,21.6,2474,22000,8340],[1700,68.58,4.04,20.4,2502,22000,8519],[1700,72.76,3.81,19.2,2529,22000,8715],[1700,78.92,3.51,17.7,2564,22000,8990],[1800,83.66,3.50,16.7,2565,22000,9109],[1800,92.31,3.18,15.2,2604,22000,9459],[1800,105.44,2.78,13.3,2651,22000,9950],[1800,114.80,2.55,12.2,2678,22000,10275],[1800,120.42,2.43,11.6,2692,22000,10462],[1800,132.87,2.21,10.5,2719,22000,10856],[1800,144.69,2.03,9.7,2740,22000,11208],[1800,165.25,1.77,8.5,2770,22000,11776]],
  IB123: [[1500,7.97,30.67,175.8,2561,17308,4945],[1800,9.62,30.48,145.5,2570,17484,4995],[2000,10.33,31.52,135.5,2521,17181,4909],[2000,12.48,26.10,112.2,2775,18875,5393],[2100,13.84,24.71,101.1,2841,19393,5541],[2100,15.38,22.24,91.0,2957,20420,5834],[2200,18.58,19.29,75.4,3095,21892,6255],[2500,20.61,19.76,67.9,3073,21629,6180],[2800,22.78,20.02,61.5,3061,21364,6104],[2800,25.89,17.62,54.1,3174,22840,6526],[2800,27.51,16.58,50.9,3223,23562,6732],[2800,30.79,14.81,45.5,3306,24944,7127],[2800,31.26,14.59,44.8,3316,25133,7181],[2800,34.68,13.15,40.4,3384,26458,7559],[2800,40.53,11.25,34.5,3473,28532,8152],[3000,44.89,10.89,31.2,3490,29033,8295],[3200,49.80,10.47,28.1,3510,29606,8459],[3200,54.30,9.60,25.8,3550,30000,8825],[3200,59.36,8.78,23.6,3589,30000,9214],[3300,62.59,8.59,22.4,3598,30000,9319],[3300,69.43,7.74,20.2,3638,30000,9795],[3500,74.42,7.66,18.8,3641,30000,9859],[3500,80.04,7.12,17.5,3667,30000,10211],[3500,89.87,6.34,15.6,3703,30000,10788],[3500,99.70,5.72,14.0,3733,30000,11324],[3500,106.65,5.35,13.1,3750,30000,11682],[3500,119.60,4.77,11.7,3777,30000,12309],[3500,129.96,4.39,10.8,3795,30000,12780],[3500,144.43,3.95,9.7,3816,30000,13395],[3500,160.23,3.56,8.7,3834,30000,14022],[3500,180.40,3.16,7.8,3853,30000,14766]],
  IB143: [[3000,10.84,45.08,129.2,2299,15530,15530],[3100,11.87,42.55,118.0,2395,15973,15973],[3100,14.49,34.86,96.7,2685,17731,17731],[3200,17.04,30.59,82.2,2847,18933,18933],[3600,18.66,31.43,75.0,2815,18542,18542],[4000,21.00,31.03,66.7,2830,18460,18460],[4400,22.77,31.47,61.5,2813,18031,18031],[4600,25.63,29.24,54.6,2898,18668,18668],[4600,27.44,27.30,51.0,2971,19429,19429],[4700,30.05,25.48,46.6,3040,20146,20146],[4700,33.01,23.19,42.4,3126,21254,21254],[4800,36.67,21.32,38.2,3197,22216,22216],[4800,40.29,19.41,34.8,3269,23399,23399],[4800,44.16,17.70,31.7,3334,24589,24589],[5000,48.35,16.84,28.9,3366,25162,25162],[5000,53.16,15.32,26.3,3424,26469,26469],[5000,54.63,14.91,25.6,3439,26852,26852],[5000,59.02,13.80,23.7,3481,27958,27958],[5000,64.88,12.55,21.6,3528,29352,29352],[5000,70.43,11.56,19.9,3566,30597,30597],[5000,77.12,10.56,18.1,3603,32010,32010],[5000,85.54,9.52,16.4,3643,33680,33680],[5000,94.13,8.65,14.9,3675,35271,35271],[5000,105.83,7.70,13.2,3712,37290,37290],[5000,111.94,7.28,12.5,3728,38286,38286],[5000,124.62,6.54,11.2,3755,40000,40000],[5000,136.44,5.97,10.3,3777,40000,40000],[5000,149.59,5.44,9.4,3797,40000,40000],[5000,166.53,4.89,8.4,3818,40000,40000],[5000,187.24,4.35,7.5,3838,40000,40000]],
  IB153: [[4500,10.49,69.86,133.4,7032,32656,32656],[4500,12.64,57.98,110.7,7516,35147,35147],[5000,14.01,58.13,99.9,7509,35853,35853],[5000,15.40,52.89,90.9,7723,37222,37222],[6000,18.56,52.67,75.5,7732,38582,38582],[6500,20.56,51.49,68.1,7780,39483,39483],[6700,23.86,45.74,58.7,8014,41653,41653],[6800,25.19,43.98,55.6,8085,42436,42436],[8000,28.23,46.16,49.6,7997,42686,42686],[8000,30.35,42.94,46.1,8128,44001,44001],[8000,33.63,38.74,41.6,8298,45923,45923],[8000,35.02,37.21,40.0,8361,46696,46696],[8000,38.81,33.58,36.1,8509,48712,48712],[8000,42.30,30.81,33.1,8621,50453,50453],[8000,47.53,27.41,29.4,8759,52896,52896],[8000,50.56,25.77,27.7,8826,54227,54227],[8000,54.64,23.85,25.6,8904,55937,55937],[8000,57.27,22.75,24.4,8949,56996,56996],[8000,60.92,21.39,23.0,9005,58412,58412],[8000,63.47,20.53,22.1,9039,59367,59367],[8000,71.15,18.32,19.7,9130,62097,62097],[8000,77.22,16.87,18.1,9188,64121,64121],[8000,83.89,15.53,16.7,9243,65000,65000],[8000,87.65,14.87,16.0,9270,65000,65000],[8000,93.05,14.00,15.1,9305,65000,65000],[8000,103.12,12.64,13.6,9361,65000,65000],[8000,123.88,10.52,11.3,9447,65000,65000],[8000,134.27,9.71,10.4,9480,65000,65000],[8000,149.26,8.73,9.4,9520,65000,65000],[8000,165.42,7.88,8.5,9554,65000,65000]],
  IB163: [[6800,8.89,124.57,157.4,7073,46145,46145],[7900,10.58,121.68,132.4,7148,47640,47640],[7700,11.87,105.67,118.0,7565,50376,50376],[8800,12.81,111.91,109.3,7403,50078,50078],[9600,14.08,111.03,99.4,7426,50762,50762],[10000,15.52,104.94,90.2,7584,52265,52265],[9900,16.39,98.41,85.4,7754,53698,53698],[10400,18.02,94.03,77.7,7869,55082,55082],[10700,19.96,87.33,70.2,8043,57072,57072],[10400,21.94,77.20,63.8,8307,60008,60008],[10500,24.17,70.75,57.9,8475,62369,62369],[11100,26.58,68.03,52.7,8546,63887,63887],[10200,28.80,57.69,48.6,8815,67696,65000],[11500,30.92,60.58,45.3,8740,67456,65000],[11900,34.25,56.59,40.9,8844,69762,65000],[12300,37.66,53.20,37.2,8932,71943,65000],[12700,40.65,50.89,34.4,8992,73630,65000],[12000,45.09,43.35,31.1,9189,78186,65000],[13000,51.00,41.52,27.4,9236,80000,65000],[13000,53.63,39.48,26.1,9289,80000,65000],[13000,58.97,35.91,23.7,9382,80000,65000],[13000,69.78,30.35,20.1,9527,80000,65000],[13000,76.72,27.60,18.2,9599,80000,65000],[13000,87.54,24.19,16.0,9688,80000,65000],[13000,96.25,22.00,14.6,9745,80000,65000],[13000,103.93,20.37,13.5,9787,80000,65000],[13000,114.27,18.53,12.2,9835,80000,65000],[13000,126.29,16.77,11.1,9881,80000,65000],[13000,138.85,15.25,10.1,9921,80000,65000],[13000,154.83,13.68,9.0,9962,80000,65000]]
};


// Convert array data to objects
const parseData = (model) => GEAR_DATA[model].map((row, index) => ({
  id: `${model}-${index}`,
  model: `${model}`,
  Mn2: row[0],
  i: row[1],
  Pn1: row[2],
  n2: row[3],
  Fr1: row[4],
  Fr2_DSP: row[5],
  Fr2_C: row[6]
}));

// Get all gear data
const getAllGearData = () => {
  return Object.keys(GEAR_DATA).flatMap(model => parseData(model));
};

const GearSelectorApp = () => {
  const [view, setView] = useState('selector');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGears, setSelectedGears] = useState([]);

  // Motor and output specifications
  const [motorKW, setMotorKW] = useState('');
  const [outputRPM, setOutputRPM] = useState('');
  const [inputRPM] = useState(1400); // Standard motor speed

  const [filters, setFilters] = useState({
    minTorque: '',
    maxTorque: '',
    minRatio: '',
    maxRatio: '',
    minPower: '',
    maxPower: '',
    minSpeed: '',
    maxSpeed: ''
  });

  const allGearData = getAllGearData();

  const filteredData = useMemo(() => {
    let data = allGearData;

    // Calculate required gear ratio if motorKW and outputRPM are provided
    let requiredRatio = null;
    if (motorKW && outputRPM && inputRPM) {
      requiredRatio = inputRPM / parseFloat(outputRPM);
    }

    // Apply smart filtering based on motor specs
    if (motorKW && parseFloat(motorKW) > 0) {
      const kw = parseFloat(motorKW);
      // Filter gears that can handle at least 80% of the motor power
      data = data.filter(gear => gear.Pn1 >= kw * 0.8);
    }

    if (requiredRatio) {
      // Filter gears with ratio within ±20% of required ratio
      const tolerance = 0.2;
      data = data.filter(gear => {
        const ratioDiff = Math.abs(gear.i - requiredRatio) / requiredRatio;
        return ratioDiff <= tolerance;
      });

      // Sort by how close the ratio is to required ratio and power match
      data = data.map(gear => {
        const ratioDiff = Math.abs(gear.i - requiredRatio) / requiredRatio;
        const powerDiff = motorKW ? Math.abs(gear.Pn1 - parseFloat(motorKW)) / parseFloat(motorKW) : 0;
        const speedMatch = Math.abs(gear.n2 - parseFloat(outputRPM)) / parseFloat(outputRPM);
        const matchScore = (1 - ratioDiff) * 0.4 + (1 - powerDiff) * 0.3 + (1 - speedMatch) * 0.3;
        const serviceFactor = motorKW ? (gear.Pn1 / parseFloat(motorKW)).toFixed(2) : '-';
        return { ...gear, matchScore: (matchScore * 100).toFixed(1), serviceFactor };
      }).sort((a, b) => b.matchScore - a.matchScore);
    }

    // Calculate service factor for all gears if motorKW is provided (even without ratio filtering)
    if (motorKW && !requiredRatio) {
      data = data.map(gear => {
        const serviceFactor = (gear.Pn1 / parseFloat(motorKW)).toFixed(2);
        return { ...gear, serviceFactor };
      });
    }

    // Apply search filter
    if (searchTerm) {
      data = data.filter(gear =>
        gear.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Object.values(gear).some(val =>
          val.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply numeric filters
    if (filters.minTorque) data = data.filter(gear => gear.Mn2 >= parseFloat(filters.minTorque));
    if (filters.maxTorque) data = data.filter(gear => gear.Mn2 <= parseFloat(filters.maxTorque));
    if (filters.minRatio) data = data.filter(gear => gear.i >= parseFloat(filters.minRatio));
    if (filters.maxRatio) data = data.filter(gear => gear.i <= parseFloat(filters.maxRatio));
    if (filters.minPower) data = data.filter(gear => gear.Pn1 >= parseFloat(filters.minPower));
    if (filters.maxPower) data = data.filter(gear => gear.Pn1 <= parseFloat(filters.maxPower));
    if (filters.minSpeed) data = data.filter(gear => gear.n2 >= parseFloat(filters.minSpeed));
    if (filters.maxSpeed) data = data.filter(gear => gear.n2 <= parseFloat(filters.maxSpeed));

    // Limit to 10 results
    return data.slice(0, 10);
  }, [allGearData, searchTerm, filters, motorKW, outputRPM, inputRPM]);

  const handleAddToCompare = (gear) => {
    if (selectedGears.length < 4 && !selectedGears.find(g => g.id === gear.id)) {
      setSelectedGears([...selectedGears, gear]);
    }
  };

  const handleRemoveFromCompare = (gearId) => {
    setSelectedGears(selectedGears.filter(g => g.id !== gearId));
  };

  const clearFilters = () => {
    setFilters({
      minTorque: '',
      maxTorque: '',
      minRatio: '',
      maxRatio: '',
      minPower: '',
      maxPower: '',
      minSpeed: '',
      maxSpeed: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Gear Selector & Comparison Tool</h1>
          <p className="text-slate-600">Find and compare the perfect gear for your application</p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg shadow-lg p-1 flex">
            <button
              onClick={() => setView('selector')}
              className={`px-6 py-2 rounded-md transition-all ${
                view === 'selector'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Gear Selector
            </button>
            <button
              onClick={() => setView('comparison')}
              className={`px-6 py-2 rounded-md transition-all ${
                view === 'comparison'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Compare ({selectedGears.length})
            </button>
          </div>
        </div>

        {view === 'selector' ? (
          <>
            {/* Motor Specifications Input */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 mb-6 text-white">
              <h2 className="text-2xl font-bold mb-4">Motor & Output Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Motor Power (kW)</label>
                  <select
                    value={motorKW}
                    onChange={(e) => setMotorKW(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-300"
                  >
                    <option value="">Select motor kW</option>
                    <option value="0.18">0.18 kW</option>
                    <option value="0.25">0.25 kW</option>
                    <option value="0.37">0.37 kW</option>
                    <option value="0.55">0.55 kW</option>
                    <option value="0.75">0.75 kW</option>
                    <option value="1.1">1.1 kW</option>
                    <option value="1.5">1.5 kW</option>
                    <option value="2.2">2.2 kW</option>
                    <option value="3">3 kW</option>
                    <option value="4">4 kW</option>
                    <option value="5.5">5.5 kW</option>
                    <option value="7.5">7.5 kW</option>
                    <option value="11">11 kW</option>
                    <option value="15">15 kW</option>
                    <option value="18.5">18.5 kW</option>
                    <option value="22">22 kW</option>
                    <option value="30">30 kW</option>
                    <option value="37">37 kW</option>
                    <option value="45">45 kW</option>
                    <option value="60">60 kW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Desired Output RPM</label>
                  <input
                    type="number"
                    placeholder="Enter output rpm"
                    value={outputRPM}
                    onChange={(e) => setOutputRPM(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-300"
                    step="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Motor Speed (RPM)</label>
                  <input
                    type="number"
                    value={inputRPM}
                    disabled
                    className="w-full px-4 py-3 rounded-lg bg-blue-500 text-white cursor-not-allowed"
                  />
                  <p className="text-xs mt-1 opacity-80">Standard motor speed</p>
                </div>
              </div>
              {motorKW && outputRPM && (
                <div className="mt-4 p-3 bg-blue-500 rounded-lg">
                  <p className="font-medium">Required Gear Ratio: {(inputRPM / parseFloat(outputRPM)).toFixed(2)}</p>
                  <p className="text-sm opacity-90">Showing gears within ±20% of required ratio</p>
                </div>
              )}
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search gears by model or specifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <Filter className="w-5 h-5" />
                  Advanced Filters
                </button>
              </div>

              {/* Advanced Filters */}
              {showFilters && (
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-slate-700">Advanced Filters</h3>
                    <button onClick={clearFilters} className="text-sm text-blue-600 hover:text-blue-800">
                      Clear All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-xs text-slate-600">Min Torque (Nm)</label>
                      <input
                        type="number"
                        value={filters.minTorque}
                        onChange={(e) => setFilters({...filters, minTorque: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Min Mn₂"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Max Torque (Nm)</label>
                      <input
                        type="number"
                        value={filters.maxTorque}
                        onChange={(e) => setFilters({...filters, maxTorque: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Max Mn₂"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Min Ratio</label>
                      <input
                        type="number"
                        value={filters.minRatio}
                        onChange={(e) => setFilters({...filters, minRatio: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Min i"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Max Ratio</label>
                      <input
                        type="number"
                        value={filters.maxRatio}
                        onChange={(e) => setFilters({...filters, maxRatio: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Max i"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Min Power (kW)</label>
                      <input
                        type="number"
                        value={filters.minPower}
                        onChange={(e) => setFilters({...filters, minPower: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Min Pn₁"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Max Power (kW)</label>
                      <input
                        type="number"
                        value={filters.maxPower}
                        onChange={(e) => setFilters({...filters, maxPower: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Max Pn₁"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Min Speed (rpm)</label>
                      <input
                        type="number"
                        value={filters.minSpeed}
                        onChange={(e) => setFilters({...filters, minSpeed: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Min n₂"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-600">Max Speed (rpm)</label>
                      <input
                        type="number"
                        value={filters.maxSpeed}
                        onChange={(e) => setFilters({...filters, maxSpeed: e.target.value})}
                        className="w-full px-3 py-1.5 border border-slate-300 rounded text-sm"
                        placeholder="Max n₂"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 text-sm text-slate-600">
                Showing {filteredData.length} gears | Selected for comparison: {selectedGears.length}/4
              </div>
            </div>

            {/* Gear Table */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <tr>
                      {motorKW && outputRPM && <th className="px-4 py-3 text-center text-sm font-semibold">Match %</th>}
                      <th className="px-4 py-3 text-left text-sm font-semibold">Model</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">n₂ [rpm]</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">i</th>
                      {motorKW && <th className="px-4 py-3 text-center text-sm font-semibold">SF</th>}
                      <th className="px-4 py-3 text-left text-sm font-semibold">Mn₂ [Nm]</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">Fr₁ [N]</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">Fr₂ C [N]</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredData.map((gear) => {
                      const isSelected = selectedGears.find(g => g.id === gear.id);
                      const matchScore = gear.matchScore;
                      const matchColor = matchScore >= 80 ? 'text-green-600 font-bold' : matchScore >= 60 ? 'text-blue-600 font-semibold' : 'text-slate-600';
                      return (
                        <tr key={gear.id} className={`hover:bg-blue-50 transition-colors ${isSelected ? 'bg-blue-100' : ''}`}>
                          {motorKW && outputRPM && (
                            <td className="px-4 py-3 text-center">
                              <span className={`text-sm ${matchColor}`}>{matchScore}%</span>
                            </td>
                          )}
                          <td className="px-4 py-3 text-sm font-medium text-slate-900">{gear.model}</td>
                          <td className="px-4 py-3 text-sm text-slate-700">{gear.n2}</td>
                          <td className="px-4 py-3 text-sm text-slate-700">{gear.i}</td>
                          {motorKW && (
                            <td className="px-4 py-3 text-center">
                              <span className={`text-sm font-semibold ${parseFloat(gear.serviceFactor) < 1 ? 'text-red-600' : 'text-blue-700'}`}>
                                {gear.serviceFactor || '-'}
                              </span>
                            </td>
                          )}
                          <td className="px-4 py-3 text-sm text-slate-700">{gear.Mn2}</td>
                          <td className="px-4 py-3 text-sm text-slate-700">{gear.Fr1}</td>
                          <td className="px-4 py-3 text-sm text-slate-700">{gear.Fr2_C}</td>
                          <td className="px-4 py-3 text-center">
                            {isSelected ? (
                              <button
                                onClick={() => handleRemoveFromCompare(gear.id)}
                                className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 flex items-center gap-1 mx-auto"
                              >
                                <X className="w-3 h-3" />
                                Remove
                              </button>
                            ) : (
                              <button
                                onClick={() => handleAddToCompare(gear)}
                                disabled={selectedGears.length >= 4}
                                className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 disabled:bg-slate-300 flex items-center gap-1 mx-auto"
                              >
                                <Plus className="w-3 h-3" />
                                Compare
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredData.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  No gears match your filters
                </div>
              )}
            </div>
          </>
        ) : (
          /* Comparison View */
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Compare Gears</h2>
              {selectedGears.length > 0 && (
                <button
                  onClick={() => setSelectedGears([])}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              )}
            </div>

            {selectedGears.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500 mb-4">No gears selected for comparison</p>
                <button
                  onClick={() => setView('selector')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Go to Selector
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Parameter</th>
                      {selectedGears.map((gear) => (
                        <th key={gear.id} className="px-4 py-3 text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-blue-600">{gear.model}</span>
                            <button
                              onClick={() => handleRemoveFromCompare(gear.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">Output Speed (n₂)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.n2} rpm</td>
                      ))}
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">Gear Ratio (i)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.i}</td>
                      ))}
                    </tr>
                    {motorKW && (
                      <tr className="hover:bg-slate-50 bg-blue-50">
                        <td className="px-4 py-3 text-sm font-medium text-slate-700">Service Factor (SF)</td>
                        {selectedGears.map(gear => (
                          <td key={gear.id} className={`px-4 py-3 text-sm font-bold ${parseFloat(gear.serviceFactor) < 1 ? 'text-red-600' : 'text-blue-700'}`}>
                            {gear.serviceFactor || '-'}
                          </td>
                        ))}
                      </tr>
                    )}
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">MAX GEAR Output Torque (Mn₂)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.Mn2} Nm</td>
                      ))}
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">Radial Force Input (Fr₁)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.Fr1} N</td>
                      ))}
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">Radial Force D-S-P (Fr₂)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.Fr2_DSP} N</td>
                      ))}
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">Radial Force C (Fr₂)</td>
                      {selectedGears.map(gear => (
                        <td key={gear.id} className="px-4 py-3 text-sm text-slate-900">{gear.Fr2_C} N</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {selectedGears.length > 0 && selectedGears.length < 4 && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  You can compare up to 4 gears. Add {4 - selectedGears.length} more from the selector.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="font-semibold text-slate-800 mb-3">Parameter Definitions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div><span className="font-medium">Mn₂:</span> MAX GEAR Output Torque (Nm)</div>
            <div><span className="font-medium">i:</span> Gear Ratio</div>
            <div><span className="font-medium">Pn₁:</span> Input Power (kW)</div>
            <div><span className="font-medium">SF:</span> Service Factor (Pn₁ / Motor kW)</div>
            <div><span className="font-medium">n₂:</span> Output Speed (rpm)</div>
            <div><span className="font-medium">Fr₁:</span> Radial Force Input (N)</div>
            <div><span className="font-medium">Fr₂ D-S-P:</span> Radial Force Output D-S-P (N)</div>
            <div><span className="font-medium">Fr₂ C:</span> Radial Force Output C (N)</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pb-6">
          <p className="text-slate-600 text-sm">by tal molcho</p>
        </div>
      </div>
    </div>
  );
};

export default GearSelectorApp;