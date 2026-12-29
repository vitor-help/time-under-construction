  on_desklet_removed(){if(this.dead)return;this.saveWorld();this.dead=true;if(this.systemProc)try{this.systemProc.force_exit();}catch(e){}this.skyCache=null;for(let key of ["applyTimer","timer","settingsTimer"])this.cancelSource(key);this.renderLayers=null;for(let p of this.procs)try{p.force_exit();}catch(e){}if(this.weatherProc)try{this.weatherProc.force_exit();}catch(e){}if(this.geoProc)try{this.geoProc.force_exit();}catch(e){}if(this.settingsSignal&&this.settings.disconnect)this.settings.disconnect(this.settingsSignal);this.settings.finalize();}
 }
 try { return new Clock(); } catch (e) { global.logError(e); throw e; }
}
