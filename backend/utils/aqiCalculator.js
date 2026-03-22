/**
 * Indian CPCB AQI Calculator
 * Formulas based on Central Pollution Control Board (CPCB) standards.
 */

const breakpoints = {
    pm2_5: [
      { bp_lo: 0, bp_hi: 30, i_lo: 0, i_hi: 50 },
      { bp_lo: 31, bp_hi: 60, i_lo: 51, i_hi: 100 },
      { bp_lo: 61, bp_hi: 90, i_lo: 101, i_hi: 200 },
      { bp_lo: 91, bp_hi: 120, i_lo: 201, i_hi: 300 },
      { bp_lo: 121, bp_hi: 250, i_lo: 301, i_hi: 400 },
      { bp_lo: 251, bp_hi: 1000, i_lo: 401, i_hi: 500 } // Extrapolated upper limit
    ],
    pm10: [
      { bp_lo: 0, bp_hi: 50, i_lo: 0, i_hi: 50 },
      { bp_lo: 51, bp_hi: 100, i_lo: 51, i_hi: 100 },
      { bp_lo: 101, bp_hi: 250, i_lo: 101, i_hi: 200 },
      { bp_lo: 251, bp_hi: 350, i_lo: 201, i_hi: 300 },
      { bp_lo: 351, bp_hi: 430, i_lo: 301, i_hi: 400 },
      { bp_lo: 431, bp_hi: 1000, i_lo: 401, i_hi: 500 }
    ],
    no2: [
      { bp_lo: 0, bp_hi: 40, i_lo: 0, i_hi: 50 },
      { bp_lo: 41, bp_hi: 80, i_lo: 51, i_hi: 100 },
      { bp_lo: 81, bp_hi: 180, i_lo: 101, i_hi: 200 },
      { bp_lo: 181, bp_hi: 280, i_lo: 201, i_hi: 300 },
      { bp_lo: 281, bp_hi: 400, i_lo: 301, i_hi: 400 },
      { bp_lo: 401, bp_hi: 1000, i_lo: 401, i_hi: 500 }
    ],
    o3: [
      { bp_lo: 0, bp_hi: 50, i_lo: 0, i_hi: 50 },
      { bp_lo: 51, bp_hi: 100, i_lo: 51, i_hi: 100 },
      { bp_lo: 101, bp_hi: 168, i_lo: 101, i_hi: 200 },
      { bp_lo: 169, bp_hi: 208, i_lo: 201, i_hi: 300 },
      { bp_lo: 209, bp_hi: 748, i_lo: 301, i_hi: 400 },
      { bp_lo: 749, bp_hi: 2000, i_lo: 401, i_hi: 500 }
    ],
    co: [ // Note: CPCB evaluates CO in mg/m3. OpenWeather provides in μg/m3. Conversion required.
      { bp_lo: 0, bp_hi: 1.0, i_lo: 0, i_hi: 50 },
      { bp_lo: 1.1, bp_hi: 2.0, i_lo: 51, i_hi: 100 },
      { bp_lo: 2.1, bp_hi: 10, i_lo: 101, i_hi: 200 },
      { bp_lo: 10.1, bp_hi: 17, i_lo: 201, i_hi: 300 },
      { bp_lo: 17.1, bp_hi: 34, i_lo: 301, i_hi: 400 },
      { bp_lo: 34.1, bp_hi: 100, i_lo: 401, i_hi: 500 }
    ],
    so2: [
      { bp_lo: 0, bp_hi: 40, i_lo: 0, i_hi: 50 },
      { bp_lo: 41, bp_hi: 80, i_lo: 51, i_hi: 100 },
      { bp_lo: 81, bp_hi: 380, i_lo: 101, i_hi: 200 },
      { bp_lo: 381, bp_hi: 800, i_lo: 201, i_hi: 300 },
      { bp_lo: 801, bp_hi: 1600, i_lo: 301, i_hi: 400 },
      { bp_lo: 1601, bp_hi: 3000, i_lo: 401, i_hi: 500 }
    ],
    nh3: [
      { bp_lo: 0, bp_hi: 200, i_lo: 0, i_hi: 50 },
      { bp_lo: 201, bp_hi: 400, i_lo: 51, i_hi: 100 },
      { bp_lo: 401, bp_hi: 800, i_lo: 101, i_hi: 200 },
      { bp_lo: 801, bp_hi: 1200, i_lo: 201, i_hi: 300 },
      { bp_lo: 1201, bp_hi: 1800, i_lo: 301, i_hi: 400 },
      { bp_lo: 1801, bp_hi: 3000, i_lo: 401, i_hi: 500 }
    ]
  };
  
  function getSubIndex(concentration, pollutant) {
    if (concentration == null) return null;
    
    // For CO, OpenWeather gives μg/m3, but CPCB wants mg/m3.
    let cp = concentration;
    if (pollutant === 'co') {
      cp = cp / 1000;
      // Truncate to 1 decimal place to properly match breakpoints
      cp = Math.floor(cp * 10) / 10;
    } else {
      cp = Math.round(cp);
    }
  
    const bps = breakpoints[pollutant];
    if (!bps) return null;
  
    for (let bp of bps) {
      if (cp >= bp.bp_lo && cp <= bp.bp_hi) {
        // Calculation Formula: Ip = [(IHI - ILO) / (BPHI - BPLO)] * (Cp - BPLO) + ILO
        const subIndex = ((bp.i_hi - bp.i_lo) / (bp.bp_hi - bp.bp_lo)) * (cp - bp.bp_lo) + bp.i_lo;
        return Math.round(subIndex);
      }
    }
    
    // If it exceeds the maximum mapped value
    if (cp > bps[bps.length - 1].bp_hi) {
        return 500;
    }
  
    return null;
  }
  
  function getAqiCategory(aqiValue) {
    if (aqiValue <= 50) return { category: 'Good', color: '#00B050' };
    if (aqiValue <= 100) return { category: 'Satisfactory', color: '#92D050' };
    if (aqiValue <= 200) return { category: 'Moderate', color: '#FFFF00' };
    if (aqiValue <= 300) return { category: 'Poor', color: '#FF9900' };
    if (aqiValue <= 400) return { category: 'Very Poor', color: '#FF0000' };
    return { category: 'Severe', color: '#C00000' };
  }
  
  function calculateIndianAQI(components) {
    const subIndices = {
      pm2_5: getSubIndex(components.pm2_5, 'pm2_5'),
      pm10: getSubIndex(components.pm10, 'pm10'),
      no2: getSubIndex(components.no2, 'no2'),
      o3: getSubIndex(components.o3, 'o3'),
      co: getSubIndex(components.co, 'co'),
      so2: getSubIndex(components.so2, 'so2'),
      nh3: getSubIndex(components.nh3, 'nh3')
    };
  
    // Filter out null sub indices
    const validIndices = Object.values(subIndices).filter(val => val !== null);
    
    // Overall AQI is the maximum of all valid sub-indices
    const finalAqi = validIndices.length > 0 ? Math.max(...validIndices) : 0;
    
    // Determine prominent pollutant
    let prominentPollutant = null;
    let maxVal = -1;
    for (const [key, val] of Object.entries(subIndices)) {
      if (val === finalAqi && val > maxVal) {
        prominentPollutant = key;
        maxVal = val;
      }
    }
  
    const { category, color } = getAqiCategory(finalAqi);
  
    return {
      aqi: finalAqi,
      category,
      color,
      prominentPollutant,
      subIndices,
      rawConcentrations: components
    };
  }
  
  module.exports = {
    calculateIndianAQI,
    getSubIndex,
    getAqiCategory
  };
