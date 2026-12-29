const fs=require('fs'),vm=require('vm'),assert=require('assert');
const c=vm.createContext({Date,Math,console});vm.runInContext(fs.readFileSync(process.argv[2],'utf8')+'\nthis.sky=skyOf;this.fits=fits;this.decode=decodeWeather;this.gap=weatherGap;this.E=Engine;',c);
let night=new Date(2026,11,28,18,43),o={weather:true,weatherCode:1,weatherC:27};
for(let code of [1,2,3]){o.weatherCode=code;assert.equal(c.sky(night,o),'cloud');assert(!c.fits('dialogue_idle',11,night,o));assert(!c.fits('dialogue_night',1,night,o));}
o.weatherCode=0;assert.equal(c.sky(night,o),'clearNight');assert(c.fits('dialogue_night',1,night,o));
o.weatherCode=null;o.weatherC=32;assert.equal(c.sky(night,o),null);assert(!c.fits('dialogue_night',1,night,o));
o.weatherCode=3;assert.equal(c.sky(night,o),'cloud');
let raw={temperature_2m:27,weather_code:0,precipitation:0,rain:0,showers:0,cloud_cover:90};assert.equal(c.decode(raw).code,3);
assert(c.gap(1000,3600000));assert(!c.gap(1000,1100));assert(!c.gap(undefined,1100));
let e=new c.E(night);e.date=night;e.opt=o;e.chat={bank:'w_clearNight',sky:'clearNight',period:e.period(night),i:0};e.checkChat();assert.equal(e.chat,null);
console.log('Cloud codes, unknown weather, heat with clouds, cloud cover, resume gap, stale chat PASS');
