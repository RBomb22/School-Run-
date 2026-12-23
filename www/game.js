  (function () {
    'use strict';

    // =========================================================================
    // 1. UI REFERENCES, GAME DATA & PERSISTENT SAVE STATE (Starts with 50 Stars!)
    // =========================================================================
    const ui = {
      container: document.getElementById('game-container'),
      hud: document.getElementById('hud'),
      hudLevel: document.getElementById('hud-level'),
      hudTimer: document.getElementById('hud-timer'),
      houseTasks: document.getElementById('house-tasks'),
      streetProgWrap: document.getElementById('street-progress-wrap'),
      progStartIcon: document.getElementById('prog-start-icon'),
      progEndIcon: document.getElementById('prog-end-icon'),
      streetProgFill: document.getElementById('street-prog-fill'),
      streetDistLabel: document.getElementById('street-dist-label'),
      toast: document.getElementById('toast'),
      joystickZone: document.getElementById('joystick-zone'),
      joystickKnob: document.getElementById('joystick-knob'),
      houseHint: document.getElementById('house-hint'),
      houseFingerHint: document.getElementById('house-finger-hint'),
      roadFingerHint: document.getElementById('road-finger-hint'),
      streetControls: document.getElementById('street-controls'),
      btnLeft: document.getElementById('btn-left'),
      btnRight: document.getElementById('btn-right'),
      btnPedal: document.getElementById('btn-pedal'),
      btnPause: document.getElementById('btn-pause'),
      menuOverlay: document.getElementById('menu-overlay'),
      menuStars: document.getElementById('menu-stars'),
      levelList: document.getElementById('level-list'),
      btnOpenHof: document.getElementById('btn-open-hof'),
      hofOverlay: document.getElementById('hof-overlay'),
      hofList: document.getElementById('hof-list'),
      btnCloseHof: document.getElementById('btn-close-hof'),
      btnOpenShop: document.getElementById('btn-open-shop'),
      btnMusicToggle: document.getElementById('btn-music-toggle'),
      shopOverlay: document.getElementById('shop-overlay'),
      shopStars: document.getElementById('shop-stars'),
      shopGrid: document.getElementById('shop-grid'),
      tabBikes: document.getElementById('tab-bikes'),
      tabHair: document.getElementById('tab-hair'),
      tabBags: document.getElementById('tab-bags'),
      tabHelmets: document.getElementById('tab-helmets'),
      btnCloseShop: document.getElementById('btn-close-shop'),
      pauseOverlay: document.getElementById('pause-overlay'),
      btnResume: document.getElementById('btn-resume'),
      btnPauseMusic: document.getElementById('btn-pause-music'),
      btnRestart: document.getElementById('btn-restart'),
      btnQuit: document.getElementById('btn-quit'),
      resultOverlay: document.getElementById('result-overlay'),
      resultEmoji: document.getElementById('result-emoji'),
      resNewRecord: document.getElementById('res-new-record'),
      resultTitle: document.getElementById('result-title'),
      resultMsg: document.getElementById('result-msg'),
      resRunTime: document.getElementById('res-run-time'),
      resTimeWrap: document.getElementById('res-time-wrap'),
      resTime: document.getElementById('res-time'),
      resTimeLbl: document.getElementById('res-time-lbl'),
      resStars: document.getElementById('res-stars'),
      btnResRetry: document.getElementById('btn-res-retry'),
      btnResNext: document.getElementById('btn-res-next'),
      btnResMenu: document.getElementById('btn-res-menu'),
      btnResShop: document.getElementById('btn-res-shop')
    };

    const LEVELS = [
      {
        id: 1,
        name: 'Sunny Monday',
        desc: 'Flat street · Very light traffic · 145m',
        timeLimit: 56,
        routeLength: 145,
        hillAmp: 0.0,
        carCount: 2,
        pramCount: 1,
        rampCount: 3,
        puddleCount: 0,
        carSpeedMult: 0.85,
        crashPenalty: 0.5,
        stunDuration: 0.6,
        rewardStars: 1,
        isSnow: false,
        isMountain: false
      },
      {
        id: 2,
        name: 'Rolling Tuesday',
        desc: 'Gentle hills · Busier lanes · 215m',
        timeLimit: 54,
        routeLength: 215,
        hillAmp: 1.4,
        carCount: 5,
        pramCount: 2,
        rampCount: 3,
        puddleCount: 0,
        carSpeedMult: 1.14,
        crashPenalty: 0.7,
        stunDuration: 0.75,
        rewardStars: 2,
        isSnow: false,
        isMountain: false,
        requiresPrevLevel: 1
      },
      {
        id: 3,
        name: 'Rush Hour Wednesday',
        desc: 'Steeper hills · Quick traffic · 265m',
        timeLimit: 53,
        routeLength: 265,
        hillAmp: 2.1,
        carCount: 7,
        pramCount: 3,
        rampCount: 4,
        puddleCount: 0,
        carSpeedMult: 1.35,
        crashPenalty: 0.9,
        stunDuration: 0.85,
        rewardStars: 3,
        isSnow: false,
        isMountain: false,
        requiresPrevLevel: 2
      },
      {
        id: 4,
        name: 'Hilly Thursday',
        desc: 'Big climbs · Heavy rush · 315m',
        timeLimit: 52,
        routeLength: 315,
        hillAmp: 2.8,
        carCount: 9,
        pramCount: 4,
        rampCount: 4,
        puddleCount: 0,
        carSpeedMult: 1.53,
        crashPenalty: 1.0,
        stunDuration: 0.9,
        rewardStars: 4,
        isSnow: false,
        isMountain: false,
        requiresPrevLevel: 3
      },
      {
        id: 5,
        name: 'Final Bell Friday',
        desc: 'Steep hills · Busy Friday rush · 365m',
        timeLimit: 51,
        routeLength: 365,
        hillAmp: 3.4,
        carCount: 12,
        pramCount: 5,
        rampCount: 5,
        puddleCount: 0,
        carSpeedMult: 1.69,
        crashPenalty: 1.2,
        stunDuration: 0.95,
        rewardStars: 5,
        isSnow: false,
        isMountain: false,
        requiresPrevLevel: 4
      },
      {
        id: 6,
        name: 'Frosty Morning',
        desc: '❄️ Snow · Snowmen, ice & snow ploughs · 320m',
        timeLimit: 40,
        routeLength: 320,
        hillAmp: 2.2,
        carCount: 10,
        pramCount: 3,
        snowmanCount: 5,
        rampCount: 4,
        puddleCount: 5,
        carSpeedMult: 1.56,
        crashPenalty: 1.0,
        stunDuration: 0.85,
        rewardStars: 8,
        isSnow: true,
        isMountain: false,
        requiresPrevLevel: 5
      },
      {
        id: 7,
        name: 'Snowdrift Sprint',
        desc: '❄️ Snow hills · Busier ploughs & ice · 365m',
        timeLimit: 40,
        routeLength: 365,
        hillAmp: 2.8,
        carCount: 12,
        pramCount: 3,
        snowmanCount: 6,
        rampCount: 5,
        puddleCount: 0,
        carSpeedMult: 1.69,
        crashPenalty: 1.1,
        stunDuration: 0.9,
        rewardStars: 9,
        isSnow: true,
        isMountain: false,
        requiresPrevLevel: 6
      },
      {
        id: 8,
        name: 'Snowplough Avenue',
        desc: '❄️ Heavy snow ploughs · Icy climbs · 405m',
        timeLimit: 41,
        routeLength: 405,
        hillAmp: 3.4,
        carCount: 14,
        pramCount: 4,
        snowmanCount: 7,
        rampCount: 5,
        puddleCount: 7,
        carSpeedMult: 1.82,
        crashPenalty: 1.2,
        stunDuration: 0.95,
        rewardStars: 10,
        isSnow: true,
        isMountain: false,
        requiresPrevLevel: 7
      },
      {
        id: 9,
        name: 'Blizzard Rush',
        desc: '❄️ Steep snowy hills · Fast ploughs · 445m',
        timeLimit: 41,
        routeLength: 445,
        hillAmp: 4.0,
        carCount: 16,
        pramCount: 4,
        snowmanCount: 8,
        rampCount: 6,
        puddleCount: 8,
        carSpeedMult: 1.92,
        crashPenalty: 1.4,
        stunDuration: 1.0,
        rewardStars: 11,
        isSnow: true,
        isMountain: false,
        requiresPrevLevel: 8
      },
      {
        id: 10,
        name: 'Arctic Final Bell',
        desc: '❄️ Ultimate snowstorm challenge · 485m',
        timeLimit: 42,
        routeLength: 485,
        hillAmp: 4.5,
        carCount: 18,
        pramCount: 5,
        snowmanCount: 10,
        rampCount: 6,
        puddleCount: 9,
        carSpeedMult: 2.03,
        crashPenalty: 1.5,
        stunDuration: 1.05,
        rewardStars: 12,
        isSnow: true,
        isMountain: false,
        requiresPrevLevel: 9
      },
      {
        id: 11,
        name: 'Mountain Time Trial',
        desc: '🏔️ Epic 1260m Downhill · Chase your fastest alpine record!',
        timeLimit: 0, // Stopwatch time-trial!
        routeLength: 1260, // 3x longer epic alpine descent!
        hillAmp: 0,
        rampCount: 15,
        treeCount: 72,
        hikerCount: 19,
        crashPenalty: 1.0,
        stunDuration: 0.85,
        rewardStars: 12,
        isSnow: false,
        isMountain: true,
        isMountainRace: false
      },
      {
        id: 12,
        name: 'Mountain Race',
        desc: '🏁 6-Lane Alpine Race vs 3 AI Riders · Beat your friends to the finish!',
        timeLimit: 0,
        routeLength: 1260,
        hillAmp: 0,
        rampCount: 15,
        treeCount: 92,
        hikerCount: 44,
        crashPenalty: 1.0,
        stunDuration: 0.85,
        rewardStars: 12,
        isSnow: false,
        isMountain: true,
        isMountainRace: true,
        requiresPrevLevel: 11
      },
      {
        id: 13,
        name: 'Grand Canyon Race',
        desc: '🏜️ Texas Desert → Mega Cliff Jump → Canyon River Gorge & Valley Finish!',
        timeLimit: 0,
        routeLength: 1260,
        hillAmp: 0,
        rampCount: 12,
        treeCount: 108,
        hikerCount: 0,
        crashPenalty: 1.0,
        stunDuration: 0.85,
        rewardStars: 12,
        isSnow: false,
        isMountain: true,
        isMountainRace: true,
        isCanyon: true,
        requiresPrevLevel: 11
      },
      {
        id: 14,
        name: 'Jungle Race',
        desc: '🌴 6-Lane Rainforest Race · Panthers, giant snakes, elephants, monkeys & croc lagoon!',
        timeLimit: 0,
        routeLength: 1260,
        hillAmp: 0,
        rampCount: 11,
        treeCount: 104,
        hikerCount: 0,
        crashPenalty: 1.0,
        stunDuration: 0.85,
        rewardStars: 12,
        isSnow: false,
        isMountain: true,
        isMountainRace: true,
        isCanyon: false,
        isJungle: true,
        hiddenInSelection: true,
        requiresBike: 'mountain_pro'
      }
    ];

    const BIKE_CATALOG = [
      { id: 'red_cruiser', name: 'Road Bike', color: 0x94a3b8, accent: 0x475569, speedMult: 1.30, stat: 'Base Speed ⚡', cost: 0 },
      { id: 'snow_bike', name: 'Racing Bike', color: 0x38bdf8, accent: 0xf8fafc, speedMult: 1.43, stat: '+10% Speed ⚡', cost: 15, isSnowBike: true },
      { id: 'mountain_pro', name: 'Mountain Bike', color: 0x16a34a, accent: 0xf97316, speedMult: 1.70, stat: '+30% Speed ⚡', cost: 50, isMountain: true }
    ];

    const HAIR_CATALOG = [
      { id: 'short_brown', name: 'Classic Brown', style: 'short', color: 0x5a351a, cost: 0 },
      { id: 'spiky_gold', name: 'Spiky Blonde', style: 'spiky', color: 0xeab308, cost: 0 },
      { id: 'ponytail_auburn', name: 'Auburn Pony', style: 'ponytail', color: 0x9a3412, cost: 0 },
      { id: 'buns_jet', name: 'Space Buns', style: 'buns', color: 0x1e293b, cost: 0 },
      { id: 'curly_chestnut', name: 'Curly Puff', style: 'curly', color: 0x7c2d12, cost: 0 },
      { id: 'bob_pink', name: 'Bubblegum Bob', style: 'bob', color: 0xec4899, cost: 0 }
    ];

    const BAG_CATALOG = [
      { id: 'classic_red', name: 'Teal Explorer', color: 0x3898b0, accent: 0x92400e, cost: 0 },
      { id: 'ocean_pack', name: 'Crimson Pack', color: 0xf43f5e, accent: 0xfef08a, cost: 2 },
      { id: 'emerald_pack', name: 'Emerald Trek', color: 0x10b981, accent: 0xfef08a, cost: 3 },
      { id: 'galaxy_pack', name: 'Galaxy Star', color: 0x8b5cf6, accent: 0xf472b6, cost: 5 },
      { id: 'golden_pack', name: 'Champion Gold', color: 0xf59e0b, accent: 0xffffff, cost: 8 }
    ];

    const HELMET_CATALOG = [
      { id: 'classic_red', name: 'Silver Aero', color: 0xb8c0cc, stripe: 0x475569, cost: 0 },
      { id: 'cobalt_aero', name: 'Cobalt Aero', color: 0x2563eb, stripe: 0x7dd3fc, cost: 2 },
      { id: 'neon_lime', name: 'Neon Lime', color: 0x22c55e, stripe: 0xfef08a, cost: 3 },
      { id: 'berry_pro', name: 'Berry Pro', color: 0xec4899, stripe: 0xffffff, cost: 5 },
      { id: 'gold_racer', name: 'Golden Racer', color: 0xf59e0b, stripe: 0xffffff, cost: 8 }
    ];

    const CHARACTER_CATALOG = [
      {
        id: 'boy',
        name: 'Sam',
        desc: 'Grey Hoodie · Brown Hair',
        portrait: './models/boy-reference.jpg',
        shirtColor: 0xd6d3d1,
        pantsColor: 0x3b6ea5,
        skinColor: 0xfcd5b5,
        hair: { id: 'short_brown', style: 'short', color: 0x5a351a },
        bikeColor: 0x38bdf8,
        bikeAccent: 0xfef08a,
        helmet: { color: 0xb8c0cc, stripe: 0x475569 },
        bagColor: 0x3898b0
      },
      {
        id: 'boy2',
        name: 'Noah',
        portrait: './models/boy2-reference.jpg',
        shirtColor: 0x5ad2a0,
        pantsColor: 0x26446b,
        skinColor: 0x8d5524,
        hair: { id: 'curly_black', style: 'curly', color: 0x1c1410 },
        bikeColor: 0x10b981,
        bikeAccent: 0xfacc15,
        helmet: { color: 0x10b981, stripe: 0xfef08a },
        bagColor: 0xef4444
      },
      {
        id: 'girl1',
        name: 'Rose',
        portrait: './models/girl1-reference.jpg',
        shirtColor: 0xf47a7a,
        pantsColor: 0x3b6ea5,
        skinColor: 0xfcd5b5,
        hair: { id: 'blonde_pigtails', style: 'ponytail', color: 0xeab308 },
        bikeColor: 0xf43f5e,
        bikeAccent: 0xffffff,
        helmet: { color: 0xf43f5e, stripe: 0xfecdd3 },
        bagColor: 0xf43f5e
      },
      {
        id: 'girl2',
        name: 'Maya',
        desc: 'Lavender Hoodie · Twin Puffs',
        portrait: './models/girl2-reference.jpg',
        shirtColor: 0xa78bfa,
        pantsColor: 0x335882,
        skinColor: 0x8d5524,
        hair: { id: 'twin_puffs', style: 'buns', color: 0x1c1410 },
        bikeColor: 0x8b5cf6,
        bikeAccent: 0xfacc15,
        helmet: { color: 0x8b5cf6, stripe: 0xfde047 },
        bagColor: 0xf59e0b
      }
    ];

    function getSelectedCharacter() {
      return CHARACTER_CATALOG.find(c => c.id === saveData.selectedChar) || CHARACTER_CATALOG[0];
    }

    function getOtherCharacters() {
      const selId = getSelectedCharacter().id;
      return CHARACTER_CATALOG.filter(c => c.id !== selId);
    }

    // Fresh Version 5 save slot starting with 5 stars
    const SAVE_KEY = 'school_run_3d_save_v5';
    let saveData = {
      stars: 5,
      clearedLevels: [],
      bestTimes: {},
      bestChars: {},
      raceBestMedals: {},
      ownedBikes: ['red_cruiser'],
      equippedBike: 'red_cruiser',
      ownedHair: ['short_brown'],
      equippedHair: 'short_brown',
      ownedBags: ['classic_red'],
      equippedBag: 'classic_red',
      ownedHelmets: ['classic_red'],
      equippedHelmet: 'classic_red',
      selectedChar: 'boy',
      musicOn: true
    };

    function readCookieSave() {
      try {
        const match = document.cookie.match(/(?:^|; )school_run_3d_v5=([^;]*)/);
        return match ? decodeURIComponent(match[1]) : null;
      } catch (err) {
        return null;
      }
    }

    function writeCookieSave(jsonStr) {
      try {
        const maxAge = 60 * 60 * 24 * 365 * 2;
        document.cookie = `school_run_3d_v5=${encodeURIComponent(jsonStr)}; max-age=${maxAge}; path=/; SameSite=Lax`;
      } catch (err) {
        // Ignore cookie errors in restricted iframes
      }
    }

    // IndexedDB backup so stars, gear & Hall of Fame records survive even if browser/iOS clears cookies or localStorage
    function openSaveDB(cb) {
      try {
        if (!window.indexedDB) return;
        const req = window.indexedDB.open('school_run_db', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('saves')) db.createObjectStore('saves');
        };
        req.onsuccess = () => cb(req.result);
      } catch (err) {
        // Ignore IndexedDB errors in private/restricted modes
      }
    }

    function writeIndexedDBSave(jsonStr) {
      openSaveDB(db => {
        try {
          const tx = db.transaction('saves', 'readwrite');
          tx.objectStore('saves').put(jsonStr, SAVE_KEY);
        } catch (err) {
          // Ignore write errors
        }
      });
    }

    function applyParsedSave(parsed) {
      if (!parsed || typeof parsed !== 'object') return;
      saveData = Object.assign(saveData, parsed);
      if (!saveData.bestTimes || typeof saveData.bestTimes !== 'object') saveData.bestTimes = {};
      if (!saveData.bestChars || typeof saveData.bestChars !== 'object') saveData.bestChars = {};
      if (!saveData.raceBestMedals || typeof saveData.raceBestMedals !== 'object') saveData.raceBestMedals = {};
      if (saveData.raceBestMedal && !saveData.raceBestMedals[12]) saveData.raceBestMedals[12] = saveData.raceBestMedal;
      if (!Array.isArray(saveData.clearedLevels)) saveData.clearedLevels = [];
      if (!Array.isArray(saveData.ownedBikes)) saveData.ownedBikes = ['red_cruiser'];
      const validBikeIds = new Set(BIKE_CATALOG.map(b => b.id));
      const legacyMidBikes = new Set(['sky_racer', 'mint_bmx', 'violet_pro', 'gold_bolt']);
      saveData.ownedBikes = Array.from(new Set(saveData.ownedBikes.map(id => legacyMidBikes.has(id) ? 'snow_bike' : id).filter(id => validBikeIds.has(id))));
      if (!saveData.ownedBikes.includes('red_cruiser')) saveData.ownedBikes.unshift('red_cruiser');
      if (legacyMidBikes.has(saveData.equippedBike)) saveData.equippedBike = 'snow_bike';
      if (!validBikeIds.has(saveData.equippedBike)) saveData.equippedBike = 'red_cruiser';
      if (!Array.isArray(saveData.ownedHair)) saveData.ownedHair = ['short_brown'];
      if (!Array.isArray(saveData.ownedBags)) saveData.ownedBags = ['classic_red'];
      if (!Array.isArray(saveData.ownedHelmets)) saveData.ownedHelmets = ['classic_red'];
    }

    function loadSave() {
      let loadedSync = false;
      try {
        const raw = localStorage.getItem(SAVE_KEY) || readCookieSave();
        if (raw) {
          applyParsedSave(JSON.parse(raw));
          loadedSync = true;
        }
      } catch (err) {
        // Fallback to IndexedDB or default save state
      }
      // Restore from IndexedDB if localStorage/cookie was cleared by the browser/OS
      openSaveDB(db => {
        try {
          const tx = db.transaction('saves', 'readonly');
          const req = tx.objectStore('saves').get(SAVE_KEY);
          req.onsuccess = () => {
            if (!loadedSync && typeof req.result === 'string') {
              try {
                applyParsedSave(JSON.parse(req.result));
                localStorage.setItem(SAVE_KEY, req.result);
                if (typeof renderMenuLevels === 'function') renderMenuLevels();
              } catch (e) {}
            } else if (loadedSync) {
              // Keep IndexedDB in sync with the loaded save
              writeIndexedDBSave(JSON.stringify(saveData));
            }
          };
        } catch (err) {}
      });
    }
    loadSave();

    function persistSave() {
      const jsonStr = JSON.stringify(saveData);
      try {
        localStorage.setItem(SAVE_KEY, jsonStr);
      } catch (err) {
        // Fallback handled by cookie + IndexedDB
      }
      writeCookieSave(jsonStr);
      writeIndexedDBSave(jsonStr);
    }

    window.addEventListener('beforeunload', persistSave);
    window.addEventListener('pagehide', persistSave);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') persistSave();
    });

    function getEquippedBike() {
      return BIKE_CATALOG.find(b => b.id === saveData.equippedBike) || BIKE_CATALOG[0];
    }

    function getEquippedHair() {
      return HAIR_CATALOG.find(h => h.id === saveData.equippedHair) || HAIR_CATALOG[0];
    }

    function getEquippedBag() {
      return BAG_CATALOG.find(b => b.id === saveData.equippedBag) || BAG_CATALOG[0];
    }

    function getEquippedHelmet() {
      return HELMET_CATALOG.find(h => h.id === saveData.equippedHelmet) || HELMET_CATALOG[0];
    }

    function hexCol(num) {
      return '#' + num.toString(16).padStart(6, '0');
    }

    // Crisp custom-colored SVG picture previews for every shop item (including rugged Mountain Bike!)
    function buildShopPreviewSVG(tab, item) {
      const main = hexCol(item.color);
      const accent = hexCol(item.accent !== undefined ? item.accent : (item.stripe !== undefined ? item.stripe : 0xfef08a));

      if (tab === 'bikes') {
        if (item.isMountain) {
          return `
            <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
              <circle cx="27" cy="56" r="18" fill="none" stroke="#0f172a" stroke-width="7.5" stroke-dasharray="5 2.5"/>
              <circle cx="27" cy="56" r="13.5" fill="none" stroke="${accent}" stroke-width="2"/>
              <circle cx="27" cy="56" r="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <circle cx="93" cy="56" r="18" fill="none" stroke="#0f172a" stroke-width="7.5" stroke-dasharray="5 2.5"/>
              <circle cx="93" cy="56" r="13.5" fill="none" stroke="${accent}" stroke-width="2"/>
              <circle cx="93" cy="56" r="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
              <path d="M12 42 Q26 32 42 40" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
              <line x1="27" y1="56" x2="54" y2="55" stroke="${main}" stroke-width="5" stroke-linecap="round"/>
              <line x1="27" y1="56" x2="47" y2="38" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
              <line x1="54" y1="55" x2="45" y2="27" stroke="${main}" stroke-width="5" stroke-linecap="round"/>
              <line x1="45" y1="35" x2="77" y2="26" stroke="${main}" stroke-width="5.5" stroke-linecap="round"/>
              <line x1="54" y1="55" x2="77" y2="26" stroke="${main}" stroke-width="6" stroke-linecap="round"/>
              <line x1="47" y1="42" x2="62" y2="35" stroke="#facc15" stroke-width="3.5" stroke-dasharray="2.5 1.5"/>
              <line x1="93" y1="56" x2="76" y2="20" stroke="#0f172a" stroke-width="5.5" stroke-linecap="round"/>
              <line x1="82" y1="34" x2="76" y2="20" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
              <line x1="68" y1="18" x2="86" y2="18" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>
              <line x1="68" y1="18" x2="72" y2="18" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
              <line x1="82" y1="18" x2="86" y2="18" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
              <rect x="35" y="23" width="18" height="5" rx="2.5" fill="#0f172a"/>
              <circle cx="54" cy="55" r="5" fill="#cbd5e1"/>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="56" r="17" fill="none" stroke="#0f172a" stroke-width="6"/>
            <circle cx="28" cy="56" r="13" fill="none" stroke="#e2e8f0" stroke-width="2"/>
            <circle cx="92" cy="56" r="17" fill="none" stroke="#0f172a" stroke-width="6"/>
            <circle cx="92" cy="56" r="13" fill="none" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="28" y1="56" x2="54" y2="56" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="28" y1="56" x2="46" y2="30" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="54" y1="56" x2="46" y2="30" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="46" y1="30" x2="80" y2="30" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="54" y1="56" x2="80" y2="30" stroke="${main}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="92" y1="56" x2="78" y2="22" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="72" y1="21" x2="86" y2="21" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
            <rect x="85" y="24" width="15" height="12" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
            <rect x="37" y="24" width="17" height="5.5" rx="2.5" fill="#1e293b"/>
            <circle cx="54" cy="56" r="4.5" fill="#cbd5e1"/>
          </svg>
        `;
      }

      if (tab === 'helmets') {
        return `
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 50 C22 22, 46 14, 66 15 C88 16, 102 32, 100 50 L92 54 L26 54 Z" fill="${main}" stroke="#0f172a" stroke-width="2.5"/>
            <path d="M38 18 C55 13, 74 15, 88 26 L82 32 C70 23, 55 21, 42 25 Z" fill="${accent}"/>
            <rect x="44" y="34" width="14" height="5" rx="2.5" fill="rgba(15,23,42,0.55)"/>
            <rect x="64" y="34" width="14" height="5" rx="2.5" fill="rgba(15,23,42,0.55)"/>
            <path d="M25 50 L98 50 L96 56 L27 56 Z" fill="#1e293b"/>
            <path d="M44 56 L54 71 L68 71 L74 56" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="55" y="67" width="12" height="7" rx="2" fill="#ef4444"/>
          </svg>
        `;
      }

      if (tab === 'bags') {
        return `
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M48 16 C48 8, 72 8, 72 16" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
            <rect x="33" y="16" width="54" height="56" rx="14" fill="${main}" stroke="#0f172a" stroke-width="2.5"/>
            <path d="M35 30 Q60 38 85 30" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2.5"/>
            <rect x="41" y="42" width="38" height="22" rx="7" fill="${accent}" stroke="#0f172a" stroke-width="2"/>
            <line x1="46" y1="48" x2="74" y2="48" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="60" cy="48" r="2.8" fill="#facc15"/>
            <rect x="27" y="28" width="6" height="32" rx="3" fill="#1e293b"/>
            <rect x="87" y="28" width="6" height="32" rx="3" fill="#1e293b"/>
          </svg>
        `;
      }

      // Rich, illustrated cartoon portraits for all 6 hairstyles in the Shop!
      const cBase = new THREE.Color(item.color);
      const hi = '#' + cBase.clone().lerp(new THREE.Color(0xffffff), 0.28).getHexString();
      const lo = '#' + cBase.clone().lerp(new THREE.Color(0x000000), 0.28).getHexString();
      const outline = item.color === 0x1e293b ? '#64748b' : '#0f172a';

      let backHair = '';
      let frontHair = '';
      if (item.style === 'short') {
        backHair = `<path d="M34 44 C32 16, 46 8, 60 8 C74 8, 88 16, 86 44 Z" fill="${lo}" stroke="${outline}" stroke-width="2.2"/>`;
        frontHair = `
          <path d="M35 38 C35 16, 48 10, 60 10 C72 10, 85 16, 85 38 C78 27, 68 25, 60 28 C52 25, 42 27, 35 38 Z" fill="${main}" stroke="${outline}" stroke-width="2"/>
          <path d="M44 17 Q60 12 75 18 Q62 19 44 17 Z" fill="${hi}" opacity="0.7"/>
        `;
      } else if (item.style === 'spiky') {
        backHair = `<path d="M34 42 C32 22, 42 12, 60 12 C78 12, 88 22, 86 42 Z" fill="${lo}" stroke="${outline}" stroke-width="2"/>`;
        frontHair = `
          <path d="M35 38 L37 22 L45 10 L51 20 L59 5 L67 19 L77 9 L81 24 L85 38 C77 27, 68 26, 60 29 C52 26, 43 27, 35 38 Z" fill="${main}" stroke="${outline}" stroke-width="2" stroke-linejoin="round"/>
          <path d="M47 16 L59 9 L64 19 L53 20 Z" fill="${hi}" opacity="0.65"/>
        `;
      } else if (item.style === 'ponytail') {
        backHair = `
          <path d="M80 28 C96 24, 106 38, 101 58 C97 66, 88 64, 86 54 C84 44, 83 36, 78 34 Z" fill="${main}" stroke="${outline}" stroke-width="2"/>
          <path d="M88 33 C96 36, 98 46, 95 55" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
          <circle cx="84" cy="31" r="5.5" fill="#ec4899" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M34 44 C32 16, 46 8, 60 8 C74 8, 88 16, 86 44 Z" fill="${lo}" stroke="${outline}" stroke-width="2"/>
        `;
        frontHair = `
          <path d="M35 39 C35 16, 48 10, 60 10 C72 10, 85 16, 85 39 C77 26, 66 24, 58 29 C49 24, 41 28, 35 39 Z" fill="${main}" stroke="${outline}" stroke-width="2"/>
          <path d="M45 16 Q60 11 74 17" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        `;
      } else if (item.style === 'buns') {
        backHair = `
          <circle cx="35" cy="20" r="12" fill="${main}" stroke="${outline}" stroke-width="2.2"/>
          <path d="M29 16 Q35 11 41 16" fill="none" stroke="${hi}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
          <circle cx="85" cy="20" r="12" fill="${main}" stroke="${outline}" stroke-width="2.2"/>
          <path d="M79 16 Q85 11 91 16" fill="none" stroke="${hi}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
          <path d="M34 44 C32 16, 46 9, 60 9 C74 9, 88 16, 86 44 Z" fill="${lo}" stroke="${outline}" stroke-width="2"/>
        `;
        frontHair = `
          <path d="M35 38 C35 17, 48 11, 60 11 C72 11, 85 17, 85 38 C76 27, 67 25, 60 28 C53 25, 44 27, 35 38 Z" fill="${main}" stroke="${outline}" stroke-width="2"/>
          <path d="M46 17 Q60 13 74 17" fill="none" stroke="${hi}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
        `;
      } else if (item.style === 'curly') {
        backHair = `
          <g fill="${main}" stroke="${outline}" stroke-width="2">
            <circle cx="35" cy="34" r="11"/>
            <circle cx="85" cy="34" r="11"/>
            <circle cx="39" cy="20" r="12"/>
            <circle cx="81" cy="20" r="12"/>
            <circle cx="52" cy="14" r="12.5"/>
            <circle cx="68" cy="14" r="12.5"/>
            <circle cx="60" cy="12" r="12"/>
          </g>
        `;
        frontHair = `
          <path d="M37 36 C40 24, 49 22, 54 27 C59 22, 66 22, 71 27 C76 23, 81 26, 83 36 C77 28, 69 27, 60 29 C51 27, 43 28, 37 36 Z" fill="${hi}" opacity="0.55"/>
        `;
      } else if (item.style === 'bob') {
        backHair = `
          <path d="M31 44 C29 14, 46 8, 60 8 C74 8, 91 14, 89 44 C90 58, 84 66, 76 66 L44 66 C36 66, 30 58, 31 44 Z" fill="${main}" stroke="${outline}" stroke-width="2.2"/>
        `;
        frontHair = `
          <path d="M34 40 C34 15, 47 10, 60 10 C73 10, 86 15, 86 40 C78 27, 69 25, 60 27 C51 25, 42 27, 34 40 Z" fill="${main}" stroke="${outline}" stroke-width="2"/>
          <path d="M44 17 Q60 12 76 17" fill="none" stroke="${hi}" stroke-width="3.2" stroke-linecap="round" opacity="0.75"/>
        `;
      }

      return `
        <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
          <path d="M36 78 C38 64, 48 61, 60 61 C72 61, 82 64, 84 78 Z" fill="#3b82f6" stroke="#0f172a" stroke-width="2"/>
          <rect x="57" y="62" width="6" height="16" fill="#facc15"/>
          ${backHair}
          <circle cx="38" cy="44" r="5" fill="#fcd5b5" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="82" cy="44" r="5" fill="#fcd5b5" stroke="#0f172a" stroke-width="1.8"/>
          <ellipse cx="60" cy="43" rx="21" ry="23" fill="#fcd5b5" stroke="#0f172a" stroke-width="2.2"/>
          <ellipse cx="47" cy="48" rx="4" ry="2.2" fill="#fb7185" opacity="0.55"/>
          <ellipse cx="73" cy="48" rx="4" ry="2.2" fill="#fb7185" opacity="0.55"/>
          <circle cx="51.5" cy="43" r="4.2" fill="#ffffff"/>
          <circle cx="51.5" cy="43" r="2.8" fill="#0284c7"/>
          <circle cx="51.5" cy="43" r="1.5" fill="#0f172a"/>
          <circle cx="52.7" cy="41.7" r="1" fill="#ffffff"/>
          <circle cx="68.5" cy="43" r="4.2" fill="#ffffff"/>
          <circle cx="68.5" cy="43" r="2.8" fill="#0284c7"/>
          <circle cx="68.5" cy="43" r="1.5" fill="#0f172a"/>
          <circle cx="69.7" cy="41.7" r="1" fill="#ffffff"/>
          <path d="M47 37 Q51.5 34.5 56 36.5" fill="none" stroke="${outline}" stroke-width="2" stroke-linecap="round"/>
          <path d="M64 36.5 Q68.5 34.5 73 37" fill="none" stroke="${outline}" stroke-width="2" stroke-linecap="round"/>
          <path d="M54 53 Q60 58 66 53" fill="none" stroke="#9f1239" stroke-width="2.3" stroke-linecap="round"/>
          ${frontHair}
        </svg>
      `;
    }

    // =========================================================================
    // 2. AUDIO ENGINE (House, Road, Mountain Trail + SFX & Firework Pops)
    // =========================================================================
    function createAudioEngine() {
      let ctx = null;
      let wantMusic = false;

      const normalPlaylist = ['./menu-music.mp3', './icicle-sprint.mp3'];
      const mountainTrackSrc = './leap-into-gold.mp3';
      let normalIndex = 0;
      let currentTrack = 'normal'; // 'normal' | 'mountain'
      let repeatMountain = false;

      const bgmTrack = new Audio(normalPlaylist[0]);
      bgmTrack.loop = false;
      bgmTrack.preload = 'auto';
      bgmTrack.volume = 0.55;

      function loadTrack(src) {
        if (!bgmTrack.paused) {
          bgmTrack.pause();
        }
        bgmTrack.src = src;
        bgmTrack.load();
        try { bgmTrack.currentTime = 0; } catch (e) {}
      }

      function tryPlayBgm() {
        if (!wantMusic || !saveData.musicOn) return;
        if (!bgmTrack.paused && !bgmTrack.ended) return;
        if (bgmTrack.error || bgmTrack.networkState === 3) {
          bgmTrack.load();
        }
        if (bgmTrack.ended) {
          try { bgmTrack.currentTime = 0; } catch (e) {}
        }
        const p = bgmTrack.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }

      bgmTrack.addEventListener('canplay', () => {
        if (wantMusic && saveData.musicOn && bgmTrack.paused) {
          tryPlayBgm();
        }
      });

      bgmTrack.addEventListener('ended', () => {
        if (!wantMusic || !saveData.musicOn) return;
        if (currentTrack === 'mountain') {
          if (repeatMountain) {
            try { bgmTrack.currentTime = 0; } catch (e) {}
            tryPlayBgm();
          } else {
            currentTrack = 'normal';
            normalIndex = 0;
            loadTrack(normalPlaylist[normalIndex]);
            tryPlayBgm();
          }
        } else {
          normalIndex = (normalIndex + 1) % normalPlaylist.length;
          loadTrack(normalPlaylist[normalIndex]);
          tryPlayBgm();
        }
      });

      function pauseBgm(reset = false) {
        if (!bgmTrack.paused) {
          bgmTrack.pause();
        }
        if (reset) {
          try { bgmTrack.currentTime = 0; } catch (e) {}
        }
      }

      function ensureCtx() {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) ctx = new AC();
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return ctx;
      }

      function tone(freq, dur, type = 'sine', vol = 0.08, endFreq = null, delay = 0) {
        const c = ensureCtx();
        if (!c || !freq) return;
        const now = c.currentTime + delay;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + dur + 0.03);
      }

      function stopMusic(resetTrack = false) {
        wantMusic = false;
        pauseBgm(resetTrack);
      }

      function startMusic(mode = null) {
        wantMusic = true;
        if (mode === 'mountain') {
          repeatMountain = true;
          if (currentTrack !== 'mountain') {
            currentTrack = 'mountain';
            loadTrack(mountainTrackSrc);
          }
        } else if (mode === 'menu' || mode === 'house' || mode === 'road') {
          repeatMountain = false;
        }
        if (!saveData.musicOn) {
          pauseBgm(false);
          return;
        }
        tryPlayBgm();
      }

      return {
        unlock() {
          ensureCtx();
          tryPlayBgm();
        },
        startMusic,
        stopMusic,
        pickup() {
          tone(523.25, 0.12, 'sine', 0.09);
          tone(659.25, 0.16, 'sine', 0.09, null, 0.09);
          tone(783.99, 0.22, 'sine', 0.09, null, 0.18);
        },
        doorOpen() {
          tone(440, 0.14, 'triangle', 0.1);
          tone(554.37, 0.16, 'triangle', 0.1, null, 0.1);
          tone(659.25, 0.28, 'triangle', 0.11, null, 0.2);
        },
        pedal() {
          tone(190, 0.06, 'triangle', 0.035, 250);
        },
        ramp() {
          tone(330, 0.24, 'sine', 0.11, 780);
          tone(520, 0.26, 'triangle', 0.07, 980, 0.05);
        },
        splash() {
          tone(280, 0.16, 'sawtooth', 0.06, 110);
        },
        iceSlip() {
          tone(1040, 0.14, 'sine', 0.06, 480);
          tone(740, 0.16, 'triangle', 0.05, 1280, 0.06);
        },
        crash() {
          tone(160, 0.28, 'sawtooth', 0.12, 55);
          tone(110, 0.24, 'square', 0.07, 45, 0.05);
        },
        fireworkPop() {
          tone(140, 0.22, 'sawtooth', 0.06, 48);
          tone(880, 0.12, 'sine', 0.04, 1520, 0.03);
          tone(1180, 0.14, 'triangle', 0.035, 620, 0.07);
        },
        win() {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            tone(f, 0.26, 'triangle', 0.1, null, i * 0.11);
          });
        },
        lose() {
          [392.0, 349.2, 311.1, 261.6].forEach((f, i) => {
            tone(f, 0.26, 'sine', 0.09, null, i * 0.14);
          });
        }
      };
    }

    const audio = createAudioEngine();

    // =========================================================================
    // 3. THREE.JS SCENE, HIGH-PRECISION DEPTH CAMERA, LIGHTING & TEXTURES
    // =========================================================================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x38bdf8);
    scene.fog = new THREE.FogExp2(0x38bdf8, 0.0044);

    // Detect iPhone / iPad (including iPadOS Safari reporting MacIntel + touch) / Android for mobile GPU optimizations
    const IS_MOBILE_GPU = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    // Near plane at 0.45 dramatically improves depth-buffer precision & eliminates distant mountain flicker!
    const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.45, IS_MOBILE_GPU ? 340 : 420);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    // Full crisp 2x Retina on iPhones; smart ~1.4x-1.5x Retina cap on large iPads so framebuffer stays <=2.2M pixels (prevents iPadOS WebKit VRAM black-texture eviction!)
    function getSafePixelRatio() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!IS_MOBILE_GPU) return dpr;
      const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
      const maxMobilePixels = 2200000; // Full 2x on iPhone (~1.3M), ~1.4x-1.5x on huge iPad Pro/Air screens
      const capped = Math.sqrt(maxMobilePixels / cssPixels);
      return Math.max(1.0, Math.min(dpr, capped));
    }
    renderer.setPixelRatio(getSafePixelRatio());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;
    ui.container.appendChild(renderer.domElement);

    // Subtle warm Sky-to-Ground Environment Map (PMREM) on desktop; skipped on mobile to protect iOS WebKit VRAM & prevent black textures!
    if (!IS_MOBILE_GPU) {
      (function setupEnvMap() {
        try {
          const pmrem = new THREE.PMREMGenerator(renderer);
          const envScene = new THREE.Scene();
          envScene.background = new THREE.Color(0x60a5fa);
          const eHemi = new THREE.HemisphereLight(0xfffbeb, 0x365314, 0.72);
          const eSun = new THREE.DirectionalLight(0xfff3d6, 0.75);
          eSun.position.set(15, 25, 15);
          envScene.add(eHemi, eSun);
          scene.environment = pmrem.fromScene(envScene, 0.04).texture;
          pmrem.dispose();
        } catch (e) { /* Fallback cleanly if WebGL context skips PMREM */ }
      })();
    }

    // ---- DROP-IN .GLB 3D MODEL MANAGER (add model names here as you drop .glb files into www/models/) ----
    const AVAILABLE_GLB_MODELS = { boy: true, boy2: true, girl1: true, girl2: true, tree2: true, evergreen: true, jungletree1: true, puppy: true, backpack: true, helmet: true, 'road-bike': true, Gorilla: true, monkey: true, toothbrush: true, bowl: true, 'pyramid ruins': true, house1: true, house2: true, house3: true, house_new: true };
    const sharedLawnTexCache = {};
    function getSharedLawnTexture(rx, ry, anisotropy = 4) {
      const key = `${rx}x${ry}`;
      if (!sharedLawnTexCache[key]) {
        const t = new THREE.TextureLoader().load('./art/lawn-grass.jpg');
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(rx, ry);
        t.anisotropy = IS_MOBILE_GPU ? Math.min(2, anisotropy) : anisotropy;
        t.encoding = THREE.sRGBEncoding;
        t.userData = { sharedAsset: true };
        sharedLawnTexCache[key] = t;
      }
      return sharedLawnTexCache[key];
    }
    const gltfLoader = (typeof THREE.GLTFLoader === 'function') ? new THREE.GLTFLoader() : null;
    const glbCache = {}; // url -> Promise<gltf | null>
    function loadGlbAsset(name) {
      if (!gltfLoader || !AVAILABLE_GLB_MODELS[name]) return Promise.resolve(null);
      const url = `./models/${encodeURIComponent(name)}.glb?v=12o`;
      if (!glbCache[url]) {
        glbCache[url] = new Promise(resolve => {
          gltfLoader.load(
            url,
            gltf => {
              if (gltf && gltf.scene) {
                gltf.scene.traverse(o => {
                  if (o.isMesh && o.geometry) {
                    o.geometry.userData = o.geometry.userData || {};
                    o.geometry.userData.sharedAsset = true;
                  }
                });
              }
              resolve(gltf);
            },
            undefined,
            () => resolve(null)
          );
        });
      }
      return glbCache[url];
    }

    // Re-bake GLB ImageBitmap textures onto clean power-of-2 2D canvases (max 512px on mobile) to bypass iPadOS/iOS Safari's Metal ImageBitmap black-texture bug and cut GLB VRAM by ~16x!
    const bakedGlbTexCache = new WeakMap();
    function bakeSafeGlbTexture(tex, maxDim = 512) {
      if (!tex || !tex.image) return tex;
      if (tex.userData && tex.userData.bakedSafe) return tex;
      if (!IS_MOBILE_GPU) {
        tex.encoding = THREE.sRGBEncoding;
        return tex;
      }
      if (bakedGlbTexCache.has(tex)) return bakedGlbTexCache.get(tex);
      try {
        const img = tex.image;
        const srcW = img.width || img.naturalWidth || 512;
        const srcH = img.height || img.naturalHeight || 512;
        // Snap to clean power-of-2 <= maxDim so iOS Metal mipmaps never fail or render black
        let targetW = 1, targetH = 1;
        while (targetW * 2 <= Math.min(srcW, maxDim)) targetW *= 2;
        while (targetH * 2 <= Math.min(srcH, maxDim)) targetH *= 2;
        targetW = Math.max(64, targetW);
        targetH = Math.max(64, targetH);
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const safeTex = new THREE.CanvasTexture(canvas);
        safeTex.flipY = tex.flipY;
        safeTex.wrapS = THREE.ClampToEdgeWrapping;
        safeTex.wrapT = THREE.ClampToEdgeWrapping;
        safeTex.minFilter = THREE.LinearMipmapLinearFilter;
        safeTex.magFilter = THREE.LinearFilter;
        safeTex.anisotropy = 1;
        safeTex.encoding = THREE.sRGBEncoding;
        safeTex.userData = { bakedSafe: true, sharedAsset: true };
        safeTex.needsUpdate = true;
        bakedGlbTexCache.set(tex, safeTex);
        bakedGlbTexCache.set(safeTex, safeTex);
        if (typeof img.close === 'function') { try { img.close(); } catch (e) {} }
        tex.dispose();
        return safeTex;
      } catch (e) {
        tex.encoding = THREE.sRGBEncoding;
        return tex;
      }
    }

    // Cache normalized geometry, bounds & ONE shared MeshStandardMaterial per GLB so 100+ cloned trees never blow out iOS VRAM or turn black!
    const glbNormalizedCache = {};
    function getNormalizedGlbMeta(modelName, gltf) {
      if (glbNormalizedCache[modelName]) return glbNormalizedCache[modelName];
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const isTree = (modelName === 'tree2' || modelName === 'evergreen' || modelName === 'jungletree1');
      // Normalize materials ONCE on the cached source scene so every clone shares the exact same GPU material & texture!
      root.traverse(obj => {
        if (obj.isMesh) {
          if (obj.geometry) {
            obj.geometry.userData = obj.geometry.userData || {};
            obj.geometry.userData.sharedAsset = true;
            if (obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
          }
          if (obj.material) {
            const fixMat = mat => {
              const safeMap = mat.map ? bakeSafeGlbTexture(mat.map, 512) : null;
              if (IS_MOBILE_GPU) {
                if (mat.normalMap) mat.normalMap.dispose();
                if (mat.roughnessMap) mat.roughnessMap.dispose();
                if (mat.metalnessMap) mat.metalnessMap.dispose();
                if (mat.aoMap) mat.aoMap.dispose();
              }
              const opts = {
                map: safeMap,
                color: safeMap ? 0xffffff : (mat.color || 0xffffff),
                roughness: 0.78,
                metalness: 0.04,
                side: THREE.DoubleSide
              };
              // Skip heavy normalMap on mobile GLBs to cut VRAM & shader lookups in half
              if (mat.normalMap && !IS_MOBILE_GPU) {
                opts.normalMap = mat.normalMap;
                opts.normalScale = new THREE.Vector2(1.2, 1.2);
              }
              const out = new THREE.MeshStandardMaterial(opts);
              out.userData = { sharedAsset: true };
              return out;
            };
            obj.material = Array.isArray(obj.material) ? obj.material.map(fixMat) : fixMat(obj.material);
          }
        }
      });
      const meta = { box, size, center, isTree };
      glbNormalizedCache[modelName] = meta;
      return meta;
    }

    // Merges static meshes inside a group by shared material into 1 draw call per material (100% identical visuals, ~15x fewer draw calls!)
    function mergeStaticGroupByMaterial(group) {
      if (!group) return group;
      group.updateMatrixWorld(true);
      const invRoot = new THREE.Matrix4().copy(group.matrixWorld).invert();
      const buckets = new Map();
      const meshes = [];
      group.traverse(obj => {
        if (obj.isMesh && obj.geometry && obj.material && !Array.isArray(obj.material)) {
          meshes.push(obj);
        }
      });
      if (meshes.length <= 1) return group;
      const relMat = new THREE.Matrix4();
      meshes.forEach(m => {
        const key = m.material.uuid;
        let b = buckets.get(key);
        if (!b) {
          b = { mat: m.material, geos: [], castShadow: false, receiveShadow: false };
          buckets.set(key, b);
        }
        const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        relMat.multiplyMatrices(invRoot, m.matrixWorld);
        g.applyMatrix4(relMat);
        b.geos.push(g);
        if (m.castShadow) b.castShadow = true;
        if (m.receiveShadow) b.receiveShadow = true;
      });
      while (group.children.length > 0) group.remove(group.children[0]);
      buckets.forEach(b => {
        let totalVerts = 0;
        let hasUv = false;
        b.geos.forEach(g => {
          const p = g.attributes.position;
          if (p) totalVerts += p.count;
          if (g.attributes.uv) hasUv = true;
        });
        if (totalVerts === 0) return;
        const posArr = new Float32Array(totalVerts * 3);
        const normArr = new Float32Array(totalVerts * 3);
        const uvArr = hasUv ? new Float32Array(totalVerts * 2) : null;
        let vOff = 0;
        b.geos.forEach(g => {
          const p = g.attributes.position;
          if (!p) return;
          if (!g.attributes.normal) g.computeVertexNormals();
          const n = g.attributes.normal;
          posArr.set(p.array, vOff * 3);
          if (n) normArr.set(n.array, vOff * 3);
          if (uvArr && g.attributes.uv) uvArr.set(g.attributes.uv.array, vOff * 2);
          vOff += p.count;
          g.dispose();
        });
        const mergedGeo = new THREE.BufferGeometry();
        mergedGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
        mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
        if (uvArr) mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
        const mergedMesh = new THREE.Mesh(mergedGeo, b.mat);
        mergedMesh.castShadow = b.castShadow;
        mergedMesh.receiveShadow = b.receiveShadow;
        group.add(mergedMesh);
      });
      return group;
    }

    // Shared winter snow-cap material cache for GLB trees (zero extra texture VRAM & works on iPad/iPhone WebGL!)
    const snowTreeMatCache = new WeakMap();
    function getSnowTreeMaterial(baseMat) {
      if (!baseMat) return baseMat;
      if (snowTreeMatCache.has(baseMat)) return snowTreeMatCache.get(baseMat);
      const sm = baseMat.clone();
      sm.userData = { sharedAsset: true };
      sm.customProgramCacheKey = () => 'winter_snow_tree_v1';
      sm.onBeforeCompile = shader => {
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vSnowNormal;\nvarying vec3 vSnowPos;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSnowNormal = normalize(normal);\nvSnowPos = position;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vSnowNormal;\nvarying vec3 vSnowPos;')
          .replace(
            '#include <map_fragment>',
            `#include <map_fragment>
            float isFoliage = smoothstep(0.01, 0.12, diffuseColor.g - diffuseColor.r * 0.86);
            float snowWave = 0.13 * sin(vSnowPos.x * 12.0 + vSnowPos.z * 9.0) * cos(vSnowPos.z * 11.0 - vSnowPos.x * 8.0);
            float snowCap = smoothstep(0.22, 0.58, vSnowNormal.y + snowWave) * isFoliage;
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.98, 1.0), snowCap * 0.92);`
          );
      };
      sm.needsUpdate = true;
      snowTreeMatCache.set(baseMat, sm);
      return sm;
    }

    // Swaps placeholder primitive children in `hostGroup` with a normalized, shared-material .glb model when available
    function tryAttachGlb(hostGroup, modelName, targetHeight, rotY = 0, yOffset = 0, isSnow = false) {
      loadGlbAsset(modelName).then(gltf => {
        if (!gltf || !gltf.scene || !hostGroup) return;
        const meta = getNormalizedGlbMeta(modelName, gltf);
        const clone = gltf.scene.clone(true);
        const scale = targetHeight / Math.max(0.001, meta.size.y);
        clone.scale.setScalar(scale);
        clone.position.set(-meta.center.x * scale, -meta.box.min.y * scale + yOffset, -meta.center.z * scale);
        clone.rotation.y = rotY;
        // Skip expensive real-time shadow casting on trees on mobile or Mountain levels (saves millions of shadow-pass triangles!)
        const allowShadow = !(meta.isTree && (IS_MOBILE_GPU || state.isMountain));
        clone.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = allowShadow;
            obj.receiveShadow = !IS_MOBILE_GPU || !meta.isTree;
            if (isSnow && meta.isTree && obj.material) {
              obj.material = Array.isArray(obj.material)
                ? obj.material.map(getSnowTreeMaterial)
                : getSnowTreeMaterial(obj.material);
            }
          }
        });
        while (hostGroup.children.length > 0) hostGroup.remove(hostGroup.children[0]);
        hostGroup.add(clone);
      });
    }

    // Recolors boy.glb's light-grey hoodie on an offscreen canvas so other children (school friends & podium rivals) wear distinct colorful hoodies while keeping faces, eyes, hair & jeans untouched!
    const recoloredChildTexCache = {};
    function recolorChildTexture(srcTex, hoodieHex) {
      if (!srcTex || !srcTex.image || !hoodieHex) return null;
      const key = String(hoodieHex);
      if (recoloredChildTexCache[key]) return recoloredChildTexCache[key];
      try {
        const img = srcTex.image;
        const w = Math.min(512, img.width || 512);
        const h = Math.min(512, img.height || 512);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const hCol = new THREE.Color(hoodieHex);
        const hr = Math.min(1, hCol.r * 1.08 + 0.04);
        const hg = Math.min(1, hCol.g * 1.08 + 0.04);
        const hb = Math.min(1, hCol.b * 1.08 + 0.04);
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          // Target strictly the neutral light-grey hoodie fabric (leaves warm skin, blue jeans, brown hair & bright sclera untouched!)
          if (sat < 0.11 && lum > 0.46 && lum < 0.86) {
            const shade = Math.min(1.22, 0.35 + lum * 1.10);
            d[i]     = Math.min(255, Math.round(hr * shade * 255));
            d[i + 1] = Math.min(255, Math.round(hg * shade * 255));
            d[i + 2] = Math.min(255, Math.round(hb * shade * 255));
          }
        }
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        tex.flipY = srcTex.flipY;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = 1;
        tex.userData = { bakedSafe: true, sharedAsset: true };
        tex.needsUpdate = true;
        recoloredChildTexCache[key] = tex;
        return tex;
      } catch (e) {
        return null;
      }
    }

    // Normalizes Tripo character SkinnedMesh materials so characters NEVER turn black on mobile or desktop!
    function normalizeCharacterGlbMaterials(root) {
      if (!root) return;
      root.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = true;
        o.receiveShadow = true;
        o.frustumCulled = false;
        if (o.geometry && o.geometry.attributes && o.geometry.attributes.tangent) {
          o.geometry.deleteAttribute('tangent');
        }
        if (o.material) {
          const fixCharMat = mat => {
            const safeMap = mat.map ? bakeSafeGlbTexture(mat.map, 512) : null;
            if (IS_MOBILE_GPU) {
              if (mat.normalMap) mat.normalMap.dispose();
              if (mat.roughnessMap) mat.roughnessMap.dispose();
              if (mat.metalnessMap) mat.metalnessMap.dispose();
              if (mat.aoMap) mat.aoMap.dispose();
            }
            const opts = {
              map: safeMap,
              color: safeMap ? 0xffffff : (mat.color || 0xffffff),
              roughness: 0.78,
              metalness: 0.04,
              skinning: !!o.isSkinnedMesh,
              side: THREE.DoubleSide
            };
            if (mat.normalMap && !IS_MOBILE_GPU) {
              opts.normalMap = mat.normalMap;
              opts.normalScale = new THREE.Vector2(1.0, 1.0);
            }
            return new THREE.MeshStandardMaterial(opts);
          };
          o.material = Array.isArray(o.material) ? o.material.map(fixCharMat) : fixCharMat(o.material);
        }
      });
    }

    // Builds a mobile-safe MeshStandardMaterial for puppy.glb so textures never turn black on older iPads.
    function createSafePuppyMaterial(mat, customCacheKey) {
      const safeMap = mat.map ? bakeSafeGlbTexture(mat.map, 512) : null;
      if (IS_MOBILE_GPU) {
        if (mat.normalMap) { mat.normalMap.dispose(); mat.normalMap = null; }
        if (mat.roughnessMap) { mat.roughnessMap.dispose(); mat.roughnessMap = null; }
        if (mat.metalnessMap) { mat.metalnessMap.dispose(); mat.metalnessMap = null; }
        if (mat.aoMap) { mat.aoMap.dispose(); mat.aoMap = null; }
      }
      const opts = {
        map: safeMap,
        color: safeMap ? 0xffffff : (mat.color || 0xffffff),
        roughness: 0.78,
        metalness: 0.04,
        side: THREE.DoubleSide
      };
      if (mat.normalMap && !IS_MOBILE_GPU) {
        opts.normalMap = mat.normalMap;
        opts.normalScale = new THREE.Vector2(1.15, 1.15);
      }
      const stdMat = new THREE.MeshStandardMaterial(opts);
      if (customCacheKey) stdMat.customProgramCacheKey = () => customCacheKey;
      return stdMat;
    }

    // Loads an independent SkinnedMesh instance of any character GLB (boy, boy2, girl1, girl2) for school friends & podium rivals!
    function attachRecoloredBoyGlb(hostGroup, opts = {}) {
      const { modelName = 'boy', hoodieHex = null, animName = 'cheer', height = 1.66, phase = 0, keepChild = null, onMixer = null } = opts;
      if (!gltfLoader || !AVAILABLE_GLB_MODELS[modelName] || !hostGroup) return;
      gltfLoader.load(`./models/${modelName}.glb?v=10e`, gltf => {
        if (!gltf || !gltf.scene || !hostGroup) return;
        const model = gltf.scene;
        model.position.set(0, 0, 0);
        model.rotation.set(0, 0, 0);
        model.scale.set(1, 1, 1);
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = height / Math.max(0.001, size.y);
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        normalizeCharacterGlbMaterials(model);
        if (hoodieHex) {
          model.traverse(o => {
            if (o.isMesh && o.material) {
              const applyTint = mat => {
                const recolored = mat.map ? recolorChildTexture(mat.map, hoodieHex) : null;
                if (!recolored) return mat;
                const cloned = mat.clone();
                cloned.map = recolored;
                cloned.needsUpdate = true;
                return cloned;
              };
              o.material = Array.isArray(o.material) ? o.material.map(applyTint) : applyTint(o.material);
            }
          });
        }
        hostGroup.children.forEach(ch => {
          if (keepChild && ch === keepChild) return;
          ch.visible = false;
        });
        hostGroup.add(model);
        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const rawClip = gltf.animations.find(a => a.name.toLowerCase().includes(animName)) || gltf.animations[0];
          const clip = rawClip.clone();
          clip.tracks.forEach(tr => {
            if (/\.position$/i.test(tr.name) && /hips|root/i.test(tr.name)) {
              const vals = tr.values;
              const bx = vals[0], bz = vals[2];
              for (let vi = 0; vi < vals.length; vi += 3) { vals[vi] = bx; vals[vi + 2] = bz; }
            }
          });
          const action = mixer.clipAction(clip);
          action.time = (phase * 0.45) % Math.max(0.5, clip.duration || 1);
          action.play();
          if (onMixer) onMixer(mixer);
        }
      });
    }

    // Recolors backpack.glb's diffuse texture on an offscreen canvas to match our crisp Concept A / Shop palette!
    const recoloredBagTexCache = {};
    function recolorBackpackTexture(srcTex, primaryHex, accentHex = 0x92400e) {
      if (!srcTex || !srcTex.image) return null;
      const cacheKey = `${primaryHex}_${accentHex}`;
      if (recoloredBagTexCache[cacheKey]) return recoloredBagTexCache[cacheKey];
      try {
        const img = srcTex.image;
        const w = Math.min(512, img.width || 512);
        const h = Math.min(512, img.height || 512);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        const pCol = new THREE.Color(primaryHex);
        const aCol = new THREE.Color(accentHex);
        // Slightly brighten primary for vibrant Concept A look
        const pr = Math.min(1, pCol.r * 1.12 + 0.04);
        const pg = Math.min(1, pCol.g * 1.12 + 0.04);
        const pb = Math.min(1, pCol.b * 1.12 + 0.04);
        const ar = Math.min(1, aCol.r * 1.08 + 0.04);
        const ag = Math.min(1, aCol.g * 1.08 + 0.04);
        const ab = Math.min(1, aCol.b * 1.08 + 0.04);

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Keep neutral zippers, silver buckles, white highlights & deep seam shadows crisp
          if (sat < 0.12) continue;

          // Warm tan/leather/buckle accents shift toward accentHex; main fabric shifts cleanly to Concept A primaryHex
          const isWarmAccent = (r > g * 1.18 && g > b * 1.25 && lum > 0.22 && lum < 0.78);
          const tr = isWarmAccent ? ar : pr;
          const tg = isWarmAccent ? ag : pg;
          const tb = isWarmAccent ? ab : pb;

          const shade = Math.min(1.24, 0.30 + lum * 1.18);
          const blend = Math.min(1, (sat - 0.10) * 3.2);
          const nr = Math.min(255, Math.round(tr * shade * 255));
          const ng = Math.min(255, Math.round(tg * shade * 255));
          const nb = Math.min(255, Math.round(tb * shade * 255));

          d[i]     = Math.round(r * (1 - blend) + nr * blend);
          d[i + 1] = Math.round(g * (1 - blend) + ng * blend);
          d[i + 2] = Math.round(b * (1 - blend) + nb * blend);
        }
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        tex.flipY = srcTex.flipY;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = 1;
        tex.userData = { bakedSafe: true, sharedAsset: true };
        tex.needsUpdate = true;
        recoloredBagTexCache[cacheKey] = tex;
        return tex;
      } catch (e) {
        return null;
      }
    }

    // Attaches a cleanly normalized, Concept-A-recolored backpack.glb to hostGroup
    function attachTintedBackpackGlb(hostGroup, targetHeight, primaryHex, accentHex = 0x92400e, opts = {}) {
      const { replaceChildren = true, rotY = 0, pos = null, yOffset = 0, openTop = false, onReady = null } = opts;
      loadGlbAsset('backpack').then(gltf => {
        if (!gltf || !gltf.scene || !hostGroup) return;
        const clone = gltf.scene.clone(true);
        const box = new THREE.Box3().setFromObject(clone);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = targetHeight / Math.max(0.001, size.y);
        clone.scale.setScalar(scale);
        clone.position.set(
          -center.x * scale + (pos ? pos.x : 0),
          -box.min.y * scale + yOffset + (pos ? pos.y : 0),
          -center.z * scale + (pos ? pos.z : 0)
        );
        clone.rotation.y = rotY;
        const clipLocalY = box.min.y + size.y * 0.66;
        clone.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
            if (obj.material) {
              const fixMat = mat => {
                const safeMap = mat.map ? bakeSafeGlbTexture(mat.map, 512) : null;
                if (IS_MOBILE_GPU) {
                  if (mat.normalMap) { mat.normalMap.dispose(); mat.normalMap = null; }
                  if (mat.roughnessMap) { mat.roughnessMap.dispose(); mat.roughnessMap = null; }
                  if (mat.metalnessMap) { mat.metalnessMap.dispose(); mat.metalnessMap = null; }
                  if (mat.aoMap) { mat.aoMap.dispose(); mat.aoMap = null; }
                }
                const recolored = safeMap ? recolorBackpackTexture(safeMap, primaryHex, accentHex) : null;
                const finalMap = recolored || safeMap || null;
                const matOpts = {
                  map: finalMap,
                  color: recolored ? 0xffffff : primaryHex,
                  roughness: 0.72,
                  metalness: 0.05,
                  side: THREE.DoubleSide
                };
                if (mat.normalMap && !IS_MOBILE_GPU) {
                  matOpts.normalMap = mat.normalMap;
                  matOpts.normalScale = new THREE.Vector2(1.15, 1.15);
                }
                const stdMat = new THREE.MeshStandardMaterial(matOpts);
                if (openTop) {
                  stdMat.customProgramCacheKey = () => 'backpack_open_top_v1';
                  // Slice open the zipped top dome of backpack.glb so the puppy sits genuinely INSIDE the open bag!
                  stdMat.onBeforeCompile = shader => {
                    shader.uniforms.uBagClipY = { value: clipLocalY };
                    shader.vertexShader = 'varying vec3 vBagLocalPos;\n' + shader.vertexShader;
                    shader.vertexShader = shader.vertexShader.replace(
                      '#include <begin_vertex>',
                      '#include <begin_vertex>\nvBagLocalPos = position;'
                    );
                    shader.fragmentShader = 'uniform float uBagClipY;\nvarying vec3 vBagLocalPos;\n' + shader.fragmentShader;
                    shader.fragmentShader = shader.fragmentShader.replace(
                      '#include <clipping_planes_fragment>',
                      '#include <clipping_planes_fragment>\nif (vBagLocalPos.y > uBagClipY) discard;'
                    );
                  };
                }
                return stdMat;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(fixMat) : fixMat(obj.material);
            }
          }
        });
        if (replaceChildren) {
          while (hostGroup.children.length > 0) hostGroup.remove(hostGroup.children[0]);
        }
        hostGroup.add(clone);
        if (onReady) onReady(clone);
      });
    }

    // ---- RECOLORED HELMET.GLB & ROAD-BIKE.GLB (+ MTB PROXY UPGRADE!) ----
    const recoloredHelmetTexCache = {};
    function recolorHelmetTexture(srcTex, shellHex, stripeHex) {
      if (!srcTex || !srcTex.image) return null;
      const cacheKey = `${shellHex}_${stripeHex}`;
      if (recoloredHelmetTexCache[cacheKey]) return recoloredHelmetTexCache[cacheKey];
      if (shellHex === 0xb8c0cc && stripeHex === 0x475569) {
        const baked = bakeSafeGlbTexture(srcTex, 512);
        recoloredHelmetTexCache[cacheKey] = baked;
        return baked;
      }
      try {
        const img = srcTex.image;
        const w = Math.min(512, img.width || 512);
        const h = Math.min(512, img.height || 512);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        const sCol = new THREE.Color(shellHex);
        const stCol = new THREE.Color(stripeHex || 0x1e293b);
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Keep red rear safety LED & dark vents/lower rim intact
          if ((r > 160 && r > g * 1.4 && r > b * 1.4) || lum < 0.24) continue;

          if (b > r + 18 && lum >= 0.18 && lum <= 0.65) {
            // Navy center stripe -> stripeHex
            const shade = Math.min(1.35, Math.max(0.45, lum / 0.36));
            d[i] = Math.min(255, Math.round(stCol.r * 255 * shade));
            d[i + 1] = Math.min(255, Math.round(stCol.g * 255 * shade));
            d[i + 2] = Math.min(255, Math.round(stCol.b * 255 * shade));
          } else if (lum > 0.55 && chroma < 42) {
            // Bright glossy white shell -> shellHex
            const shade = Math.min(1.12, Math.max(0.55, lum / 0.88));
            d[i] = Math.min(255, Math.round(sCol.r * 255 * shade));
            d[i + 1] = Math.min(255, Math.round(sCol.g * 255 * shade));
            d[i + 2] = Math.min(255, Math.round(sCol.b * 255 * shade));
          }
        }
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.flipY = srcTex.flipY;
        tex.encoding = THREE.sRGBEncoding;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = 1;
        tex.needsUpdate = true;
        recoloredHelmetTexCache[cacheKey] = tex;
        return tex;
      } catch (e) {
        return bakeSafeGlbTexture(srcTex, 512);
      }
    }

    const helmetGlbMatCache = {};
    function attachTintedHelmetGlb(hostGroup, shellHex, stripeHex) {
      if (!hostGroup) return;
      loadGlbAsset('helmet').then(gltf => {
        if (!gltf || !gltf.scene || !hostGroup) return;
        const meta = getNormalizedGlbMeta('helmet', gltf);
        const clone = gltf.scene.clone(true);
        const scale = 0.55 / Math.max(0.001, meta.size.x);
        clone.scale.setScalar(scale);
        clone.rotation.y = Math.PI; // Put rear nape + red safety light facing camera (-Z local) and visor over forehead (+Z local)
        clone.position.set(meta.center.x * scale, -meta.box.min.y * scale - 0.092, meta.center.z * scale + 0.012);

        const matKey = `${shellHex}_${stripeHex}`;
        clone.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = !IS_MOBILE_GPU;
            obj.receiveShadow = true;
            if (obj.material) {
              const applyHelmetMat = m => {
                const subKey = `${matKey}_${m.uuid}`;
                if (helmetGlbMatCache[subKey]) return helmetGlbMatCache[subKey];
                const mapTex = m.map ? recolorHelmetTexture(m.map, shellHex, stripeHex) : null;
                const hm = new THREE.MeshStandardMaterial({
                  map: mapTex,
                  color: mapTex ? 0xffffff : shellHex,
                  roughness: 0.28,
                  metalness: 0.12,
                  side: THREE.DoubleSide
                });
                hm.userData = { sharedAsset: true };
                helmetGlbMatCache[subKey] = hm;
                return hm;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(applyHelmetMat) : applyHelmetMat(obj.material);
            }
          }
        });

        hostGroup.children.forEach(ch => { ch.visible = false; });
        hostGroup.add(clone);
      });
    }

    const recoloredBikeTexCache = {};
    function recolorBikeTexture(srcTex, frameHex, accentHex, isMTB) {
      if (!srcTex || !srcTex.image) return null;
      const effFrame = isMTB ? (frameHex || 0x16a34a) : (frameHex || 0x3b82f6);
      const effAccent = (isMTB && (!accentHex || accentHex === 0xf97316)) ? 0xfacc15 : (accentHex || 0xfacc15);
      const cacheKey = `${effFrame}_${effAccent}_${isMTB ? 1 : 0}`;
      if (recoloredBikeTexCache[cacheKey]) return recoloredBikeTexCache[cacheKey];
      if (!isMTB && effFrame === 0x3b82f6) {
        const baked = bakeSafeGlbTexture(srcTex, 512);
        recoloredBikeTexCache[cacheKey] = baked;
        return baked;
      }
      try {
        const img = srcTex.image;
        const w = Math.min(512, img.width || 512);
        const h = Math.min(512, img.height || 512);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        const fCol = new THREE.Color(effFrame);
        const aCol = new THREE.Color(effAccent);
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          if (b > r + 22 && b > g + 8 && lum > 0.18) {
            // Cobalt blue frame/fork/chain-guard -> target bike frame color
            const shade = Math.min(1.32, Math.max(0.42, lum / 0.48));
            d[i] = Math.min(255, Math.round(fCol.r * 255 * shade));
            d[i + 1] = Math.min(255, Math.round(fCol.g * 255 * shade));
            d[i + 2] = Math.min(255, Math.round(fCol.b * 255 * shade));
          } else if (isMTB && lum > 0.86 && chroma < 22) {
            // Crisp white frame accent stripe -> yellow/accent stripe on Mountain Bike proxy!
            d[i] = Math.min(255, Math.round(r * 0.25 + aCol.r * 255 * 0.78));
            d[i + 1] = Math.min(255, Math.round(g * 0.25 + aCol.g * 255 * 0.78));
            d[i + 2] = Math.min(255, Math.round(b * 0.25 + aCol.b * 255 * 0.78));
          }
        }
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.flipY = srcTex.flipY;
        tex.encoding = THREE.sRGBEncoding;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = 1;
        tex.needsUpdate = true;
        recoloredBikeTexCache[cacheKey] = tex;
        return tex;
      } catch (e) {
        return bakeSafeGlbTexture(srcTex, 512);
      }
    }

    const bikeGlbMatCache = {};
    function attachBikeGlbProxy(bikeGrp, bikeSpec, procParts, frontWheel, backWheel, crankGroup) {
      if (!bikeGrp) return;
      const isMTB = !!(bikeSpec && bikeSpec.isMountain);
      const effFrame = isMTB ? ((bikeSpec && bikeSpec.color) || 0x16a34a) : ((bikeSpec && bikeSpec.color) || 0x3b82f6);
      const effAccent = (isMTB && (!bikeSpec || !bikeSpec.accent || bikeSpec.accent === 0xf97316)) ? 0xfacc15 : ((bikeSpec && bikeSpec.accent) || 0xfacc15);

      loadGlbAsset('road-bike').then(gltf => {
        if (!gltf || !gltf.scene || !bikeGrp) return;
        const meta = getNormalizedGlbMeta('road-bike', gltf);
        const clone = gltf.scene.clone(true);
        const targetHeight = isMTB ? 1.18 : 1.14;
        const scale = targetHeight / Math.max(0.001, meta.size.y);
        clone.scale.setScalar(scale);
        clone.rotation.y = Math.PI; // road-bike.glb handlebars point +Z natively -> face -Z forward
        clone.position.set(meta.center.x * scale, -meta.box.min.y * scale, meta.center.z * scale);

        const matKey = `${effFrame}_${effAccent}_${isMTB ? 1 : 0}_dynped`;
        clone.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.material) {
              const applyBikeMat = m => {
                const subKey = `${matKey}_${m.uuid}`;
                if (bikeGlbMatCache[subKey]) return bikeGlbMatCache[subKey];
                const mapTex = m.map ? recolorBikeTexture(m.map, effFrame, effAccent, isMTB) : null;
                const bm = new THREE.MeshStandardMaterial({
                  map: mapTex,
                  color: mapTex ? 0xffffff : effFrame,
                  roughness: 0.36,
                  metalness: 0.18,
                  side: THREE.DoubleSide
                });
                bm.customProgramCacheKey = () => 'bike_hide_static_pedals_v1';
                bm.onBeforeCompile = shader => {
                  shader.vertexShader = shader.vertexShader
                    .replace('#include <common>', '#include <common>\nvarying vec3 vBikeLocalPos;')
                    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBikeLocalPos = position;');
                  shader.fragmentShader = shader.fragmentShader
                    .replace('#include <common>', '#include <common>\nvarying vec3 vBikeLocalPos;')
                    .replace(
                      '#include <clipping_planes_fragment>',
                      `#include <clipping_planes_fragment>
                      if (abs(vBikeLocalPos.x) > 0.068 && vBikeLocalPos.y > 0.08 && vBikeLocalPos.y < 0.28 && vBikeLocalPos.z > -0.14 && vBikeLocalPos.z < 0.08) discard;`
                    );
                };
                bm.userData = { sharedAsset: true };
                bikeGlbMatCache[subKey] = bm;
                return bm;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(applyBikeMat) : applyBikeMat(obj.material);
            }
          }
        });

        // Hide procedural fallback parts now that sculpted road-bike.glb is ready
        for (let i = 0; i < procParts.length; i++) {
          if (procParts[i]) procParts[i].visible = false;
        }
        bikeGrp.add(clone);

        // Align animated crankset & wheel pivot groups to road-bike.glb's bottom bracket & axles
        if (crankGroup) {
          crankGroup.position.set(0, isMTB ? 0.335 : 0.32, 0.06);
          crankGroup.visible = true;
        }
        const wheelY = isMTB ? 0.36 : 0.35;
        const wheelZ = isMTB ? 0.50 : 0.48;
        if (frontWheel) frontWheel.position.set(0, wheelY, -wheelZ);
        if (backWheel) backWheel.position.set(0, wheelY, wheelZ);

        // Mountain Bike Proxy Add-On Kit: matte-black front & rear mudguards, yellow rear coil shock, yellow grips, & spinning knobby/yellow-rim wheels!
        if (isMTB) {
          const mtbKit = new THREE.Group();
          const mudMat = makeMat(0x1e293b, 0.72, 0.08);
          const gripMat = makeGlossyMat(effAccent, 0.35, 0.12);
          const coilMat = makeGlossyMat(effAccent, 0.24, 0.35);
          const rotorMat = makeGlossyMat(0xe2e8f0, 0.22, 0.78);
          const knobMat = makeMat(0x0f172a, 0.9, 0.04);

          // Sculpted matte-black front & rear arched mudguards over both tires
          [-wheelZ, wheelZ].forEach((wz, idx) => {
            const fender = new THREE.Mesh(
              new THREE.TorusGeometry(0.41, 0.046, 10, 18, Math.PI * 0.58),
              mudMat
            );
            fender.rotation.y = Math.PI / 2;
            fender.rotation.z = idx === 0 ? 0.58 : 0.72;
            fender.scale.set(1.0, 1.0, 1.75);
            fender.position.set(0, wheelY + 0.01, wz);
            fender.castShadow = true;
            mtbKit.add(fender);
          });

          // Yellow rear suspension coil shock nestled cleanly inside the frame triangle
          const shockGrp = new THREE.Group();
          shockGrp.position.set(0, 0.58, 0.02);
          shockGrp.rotation.x = 1.08;
          const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.32, 8), mudMat);
          shockGrp.add(piston);
          for (let ci = -2; ci <= 2; ci++) {
            const coil = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.014, 6, 12), coilMat);
            coil.rotation.x = Math.PI / 2;
            coil.position.y = ci * 0.044;
            shockGrp.add(coil);
          }
          mtbKit.add(shockGrp);

          // Bright yellow MTB handlebar grips at road-bike.glb grip ends
          [-0.35, 0.35].forEach(gx => {
            const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.145, 10), gripMat);
            grip.rotation.z = Math.PI / 2;
            grip.position.set(gx, 1.08, -0.17);
            mtbKit.add(grip);
          });
          bikeGrp.add(mtbKit);

          // Spinning MTB tire knobs, yellow inner rim rings & disc brake rotors mounted on frontWheel & backWheel
          [frontWheel, backWheel].forEach(wg => {
            if (!wg) return;
            [-0.034, 0.034].forEach(rx => {
              const yRim = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.020, 8, 22), gripMat);
              yRim.rotation.y = Math.PI / 2;
              yRim.position.x = rx;
              wg.add(yRim);
            });
            const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.014, 12), rotorMat);
            rotor.rotation.z = Math.PI / 2;
            rotor.position.x = -0.052;
            wg.add(rotor);
            // 8 chunkier tread lugs + 2 bright orange reflectors so wheel forward rotation never aliases backwards at high race speeds!
            const reflMat = makeGlossyMat(0xf97316, 0.25, 0.3);
            [-0.21, 0.21].forEach(ry => {
              const refl = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.075, 0.036), reflMat);
              refl.position.set(0, ry, 0);
              wg.add(refl);
            });
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2;
              const knob = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.042, 0.058), knobMat);
              knob.position.set(0, Math.sin(a) * 0.365, Math.cos(a) * 0.365);
              knob.rotation.x = -a;
              wg.add(knob);
            }
          });
        }
      });
    }

    // Styles untextured sculpted house GLBs with Concept A sloped shingle roofs, pastel clapboard walls, trim & stone base!
    function attachStylizedHouseGlb(hostGroup, modelName, targetHeight, rotY, wallHex, roofHex, isSnow = false) {
      loadGlbAsset(modelName).then(gltf => {
        if (!gltf || !gltf.scene || !hostGroup) return;
        const clone = gltf.scene.clone(true);
        const box = new THREE.Box3().setFromObject(clone);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = targetHeight / Math.max(0.001, size.y);
        clone.scale.setScalar(scale);
        // Only slice bottom mound on older house1-3; house_new already has a completely flat bottom at y = 0!
        const groundCutFrac = (modelName === 'house_new') ? 0.0 : 0.12;
        clone.position.set(-center.x * scale, -(box.min.y + size.y * groundCutFrac) * scale, -center.z * scale);
        clone.rotation.y = rotY;

        const minY = box.min.y;
        const spanY = Math.max(0.001, size.y);
        const wallCol = new THREE.Color(wallHex).convertSRGBToLinear();
        const roofCol = new THREE.Color(isSnow ? 0xeef6ff : roofHex).convertSRGBToLinear();

        clone.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
            const hasTex = obj.material && !Array.isArray(obj.material) && obj.material.map;
            if (hasTex) {
              const rawMat = obj.material;
              const safeMap = bakeSafeGlbTexture(rawMat.map, 512);
              if (IS_MOBILE_GPU) {
                if (rawMat.normalMap) { rawMat.normalMap.dispose(); rawMat.normalMap = null; }
                if (rawMat.roughnessMap) { rawMat.roughnessMap.dispose(); rawMat.roughnessMap = null; }
                if (rawMat.metalnessMap) { rawMat.metalnessMap.dispose(); rawMat.metalnessMap = null; }
                if (rawMat.aoMap) { rawMat.aoMap.dispose(); rawMat.aoMap = null; }
              }
              const hOpts = {
                map: safeMap,
                roughness: 0.78,
                metalness: 0.04,
                side: THREE.DoubleSide
              };
              if (rawMat.normalMap && !IS_MOBILE_GPU) {
                hOpts.normalMap = rawMat.normalMap;
              }
              obj.material = new THREE.MeshStandardMaterial(hOpts);
            } else {
              const houseMat = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                roughness: 0.80,
                metalness: 0.03,
                side: THREE.DoubleSide
              });
              houseMat.customProgramCacheKey = () => 'stylized_house_shader_v1';
              houseMat.onBeforeCompile = shader => {
                shader.uniforms.uMinY = { value: minY };
                shader.uniforms.uSpanY = { value: spanY };
                shader.uniforms.uCutFrac = { value: groundCutFrac };
                shader.uniforms.uWallCol = { value: wallCol };
                shader.uniforms.uRoofCol = { value: roofCol };
                shader.vertexShader = 'varying vec3 vHPos;\nvarying vec3 vHNorm;\n' + shader.vertexShader;
                shader.vertexShader = shader.vertexShader.replace(
                  '#include <begin_vertex>',
                  '#include <begin_vertex>\nvHPos = position;\nvHNorm = normalize(normal);'
                );
                shader.fragmentShader =
                  'uniform float uMinY;\nuniform float uSpanY;\nuniform float uCutFrac;\nuniform vec3 uWallCol;\nuniform vec3 uRoofCol;\nvarying vec3 vHPos;\nvarying vec3 vHNorm;\n' +
                  shader.fragmentShader;
                shader.fragmentShader = shader.fragmentShader.replace(
                  '#include <clipping_planes_fragment>',
                  `#include <clipping_planes_fragment>
                  float hClip = (vHPos.y - uMinY) / uSpanY;
                  if (hClip < uCutFrac) discard;`
                );
                shader.fragmentShader = shader.fragmentShader.replace(
                  '#include <color_fragment>',
                  `#include <color_fragment>
                  float hNorm = clamp((vHPos.y - uMinY) / uSpanY, 0.0, 1.0);
                  float upness = vHNorm.y;
                  // Clean, simple, solid roof shading (main roof + porch overhang) with zero patchy noise
                  float mainRoof = smoothstep(0.50, 0.54, hNorm) * smoothstep(0.18, 0.34, upness);
                  float porchRoof = smoothstep(0.28, 0.33, hNorm) * (1.0 - smoothstep(0.45, 0.49, hNorm)) * smoothstep(0.48, 0.64, upness);
                  float roofMask = clamp(mainRoof + porchRoof, 0.0, 1.0);
                  vec3 col = mix(uWallCol, uRoofCol, roofMask);
                  diffuseColor.rgb *= col;`
                );
              };
              obj.material = houseMat;
            }
          }
        });
        while (hostGroup.children.length > 0) hostGroup.remove(hostGroup.children[0]);
        hostGroup.add(clone);
      });
    }

    // Upgrades the bike rider's backpack & peeking puppy to an OPEN-TOP backpack.glb with puppy.glb tucked cleanly INSIDE!
    function upgradeBikeBackpackAndPuppy(rider, backpackPup, eqBag, isSnow = false, isJungle = false) {
      if (!rider || !rider.backpack) return;
      const bagH = 0.66;
      const bagBaseY = 0.56;
      const bagZ = -0.27;
      const openFrac = 0.66;
      const openRimY = bagBaseY + bagH * openFrac; // Clean open mouth right above the front pouch (~0.995)

      // 1. Replace procedural backpack meshes with open-top tinted backpack.glb (closed top lid removed!) + dark hollow pocket
      const bagWrap = new THREE.Group();
      bagWrap.position.set(0, bagBaseY, bagZ);
      rider.backpack.add(bagWrap);

      const bagModelHost = new THREE.Group();
      bagWrap.add(bagModelHost);
      attachTintedBackpackGlb(bagModelHost, bagH, eqBag.color, eqBag.accent, {
        replaceChildren: true,
        rotY: Math.PI,
        openTop: true,
        onReady: () => {
          rider.backpack.children.forEach(ch => {
            if (ch === backpackPup.group || ch === bagWrap) return;
            ch.visible = false;
          });
        }
      });

      // Dark hollow interior cavity so looking into the open bag shows unmistakable depth around the puppy
      const cavityY = bagH * openFrac;
      const darkInsideMat = makeMat(0x0b1220, 0.96, 0.02);
      const cavity = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.148, 0.16, 20), darkInsideMat);
      cavity.scale.set(1.22, 1.0, 0.78);
      cavity.position.set(0, cavityY - 0.068, -0.005);
      bagWrap.add(cavity);

      // Clean open fabric rim + silver zipper lip around the unzipped opening (no closed lid!)
      const rimMat = makeMat(eqBag.color, 0.68, 0.05);
      const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(0.174, 0.020, 10, 24), rimMat);
      rimTorus.scale.set(1.22, 0.80, 1.0);
      rimTorus.rotation.x = Math.PI / 2;
      rimTorus.position.set(0, cavityY + 0.004, -0.005);
      bagWrap.add(rimTorus);

      const zipRim = new THREE.Mesh(new THREE.TorusGeometry(0.179, 0.007, 8, 24), makeGlossyMat(0xe2e8f0, 0.22, 0.8));
      zipRim.scale.set(1.22, 0.80, 1.0);
      zipRim.rotation.x = Math.PI / 2;
      zipRim.position.set(0, cavityY + 0.014, -0.005);
      bagWrap.add(zipRim);

      // 2. Seat real sculpted puppy.glb DEEP INSIDE the open backpack (only head, collar & resting rim paws visible!)
      if (!backpackPup || !backpackPup.group) return;
      backpackPup.basePos = new THREE.Vector3(0, openRimY + 0.01, bagZ - 0.01);
      backpackPup.group.position.copy(backpackPup.basePos);

      loadGlbAsset('puppy').then(gltf => {
        if (!gltf || !gltf.scene || !backpackPup || !backpackPup.group) return;
        const pModel = gltf.scene.clone(true);
        const box = new THREE.Box3().setFromObject(pModel);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = 0.74 / Math.max(0.001, size.y);
        pModel.scale.setScalar(scale);
        // Seat bigger puppy head cleanly inside the open bag so his chest & red collar sit right at the zipper rim (matching v8 proportions!)
        pModel.position.set(-center.x * scale, -box.min.y * scale - 0.37, -center.z * scale - 0.065);

        const inBagUniform = { value: 1.0 };
        const floatTimeUniform = { value: 0.0 };
        const floatActiveUniform = { value: 0.0 };
        backpackPup.glbInBagUniform = inBagUniform;
        backpackPup.glbTimeUniform = floatTimeUniform;
        backpackPup.glbFloatUniform = floatActiveUniform;
        pModel.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
            if (obj.material) {
              const fixMat = mat => {
                const stdMat = createSafePuppyMaterial(mat, 'backpack_puppy_clip_v1');
                // Cleanly clip the puppy's lower torso/legs inside the bag so nothing ever pokes through the sides!
                // During the Grand Canyon zero-G float (uInBag = 0, uFloat = 1), his full body pops out and waves all 4 legs + wags his tail!
                stdMat.onBeforeCompile = shader => {
                  shader.uniforms.uInBag = inBagUniform;
                  shader.uniforms.uTime = floatTimeUniform;
                  shader.uniforms.uFloat = floatActiveUniform;
                  shader.vertexShader = 'uniform float uTime;\nuniform float uFloat;\nvarying vec3 vPupLocalPos;\n' + shader.vertexShader;
                  shader.vertexShader = shader.vertexShader.replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    vPupLocalPos = position;
                    if (uFloat > 0.01) {
                      float pawMask = smoothstep(0.36, 0.02, position.y);
                      float diagPhase = (position.x * position.z >= 0.0) ? 0.0 : 3.14159;
                      transformed.x += sin(uTime * 24.0 + diagPhase) * 0.16 * pawMask * uFloat;
                      transformed.y += cos(uTime * 24.0 + diagPhase) * 0.09 * pawMask * uFloat;
                      transformed.z += sin(uTime * 18.0 + diagPhase) * 0.06 * pawMask * uFloat;
                      float tailX = smoothstep(-0.18, -0.34, position.x);
                      float tailY = smoothstep(0.28, 0.42, position.y);
                      float tailZ = smoothstep(0.14, 0.05, abs(position.z));
                      transformed.z += sin(uTime * 28.0) * 0.16 * (tailX * tailY * tailZ) * uFloat;
                    }`
                  );
                  shader.fragmentShader = 'uniform float uInBag;\nvarying vec3 vPupLocalPos;\n' + shader.fragmentShader;
                  shader.fragmentShader = shader.fragmentShader.replace(
                    '#include <clipping_planes_fragment>',
                    '#include <clipping_planes_fragment>\nif (uInBag > 0.5 && (vPupLocalPos.y < 0.44 || vPupLocalPos.x < -0.14)) discard;'
                  );
                };
                return stdMat;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(fixMat) : fixMat(obj.material);
            }
          }
        });

        // Hide procedural puppy parts, and add two cute cream paws gripping the front open edge of the backpack!
        backpackPup.head.visible = false;
        backpackPup.staticPaws.visible = false;
        backpackPup.fullBody.visible = false;

        const pupHolder = new THREE.Group();
        pupHolder.add(pModel);

        const rimPaws = new THREE.Group();
        const creamPawMat = makeStylizedMat(0xf5e6d3, 0.82, 0.02);
        [-0.115, 0.115].forEach(px => {
          const paw = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), creamPawMat);
          paw.scale.set(0.95, 0.68, 1.25);
          paw.position.set(px, 0.014, 0.135);
          rimPaws.add(paw);
        });
        pupHolder.add(rimPaws);
        backpackPup.glbRimPaws = rimPaws;

        // Cute pink wagging tongue sticking out under puppy.glb's snout (just like v8!)
        const tonguePivot = new THREE.Group();
        tonguePivot.position.set(0, 0.115, 0.215);
        const tongueMat = makeStylizedMat(0xf472b6, 0.38, 0.05);
        const tongueMesh = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.095, 0.024), tongueMat);
        tongueMesh.position.set(0, -0.042, 0.012);
        const tongueTip = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), tongueMat);
        tongueTip.scale.set(1.0, 0.85, 0.45);
        tongueTip.position.set(0, -0.088, 0.012);
        tonguePivot.add(tongueMesh, tongueTip);
        tonguePivot.rotation.x = 0.26;
        pupHolder.add(tonguePivot);
        backpackPup.glbTongue = tonguePivot;

        if (isSnow) {
          const whiteWool = makeStylizedMat(0xffffff, 0.92, 0.02);
          const redWool = makeStylizedMat(0xdc2626, 0.88, 0.02);
          const hatGrp = new THREE.Group();
          const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.04, 8, 16), whiteWool);
          cuff.rotation.x = Math.PI / 2;
          const cone = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.28, 10), redWool);
          cone.position.set(0, 0.14, -0.025);
          cone.rotation.x = -0.22;
          const pom = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), whiteWool);
          pom.position.set(0, 0.28, -0.06);
          hatGrp.add(cuff, cone, pom);
          hatGrp.position.set(0, 0.31, 0.08);
          pupHolder.add(hatGrp);
        } else if (isJungle) {
          const tanHat = makeStylizedMat(0xd6b07c, 0.85, 0.02);
          const oliveBand = makeStylizedMat(0x4d7c0f, 0.8, 0.02);
          const safariGrp = new THREE.Group();
          const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.026, 14), tanHat);
          const crown = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), tanHat);
          const band = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.142, 0.036, 12), oliveBand);
          band.position.y = 0.02;
          safariGrp.add(brim, crown, band);
          safariGrp.position.set(0, 0.32, 0.08);
          safariGrp.rotation.x = -0.08;
          pupHolder.add(safariGrp);
        }
        backpackPup.group.add(pupHolder);
        backpackPup.glbHolder = pupHolder;
      });
    }

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x166534, IS_MOBILE_GPU ? 0.72 : 0.56);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfff7d6, IS_MOBILE_GPU ? 1.05 : 0.96);
    dirLight.position.set(16, 30, 18);
    dirLight.castShadow = true;
    const shadowRes = IS_MOBILE_GPU ? 1024 : 1536;
    dirLight.shadow.mapSize.set(shadowRes, shadowRes);
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 130;
    const sc = 34;
    dirLight.shadow.camera.left = -sc;
    dirLight.shadow.camera.right = sc;
    dirLight.shadow.camera.top = sc;
    dirLight.shadow.camera.bottom = -sc;
    // Tuned shadow biases prevent shimmering / shadow acne on steep mountain slopes
    dirLight.shadow.bias = -0.0008;
    dirLight.shadow.normalBias = 0.04;
    scene.add(dirLight);
    scene.add(dirLight.target);

    // Cool sky rim light for crisp 3D silhouettes on bikes, characters & trees
    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.42);
    rimLight.position.set(-22, 18, -24);
    scene.add(rimLight);

    // Upgraded high-resolution atmospheric Sky Dome + warm sun scattering + soft clouds
    const skyGroup = new THREE.Group();
    const skyGeo = new THREE.SphereGeometry(320, 48, 32);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x0284c7) },
        midColor: { value: new THREE.Color(0x38bdf8) },
        bottomColor: { value: new THREE.Color(0xbae6fd) },
        sunDir: { value: new THREE.Vector3(55, 88, -145).normalize() }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz - (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        uniform vec3 sunDir;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = dir.y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.24, h));
          col = mix(col, topColor, smoothstep(0.20, 0.82, h));
          float sunAmt = max(0.0, dot(dir, sunDir));
          col += vec3(1.0, 0.94, 0.72) * pow(sunAmt, 14.0) * 0.28;
          col += vec3(1.0, 0.98, 0.9) * pow(sunAmt, 96.0) * 0.35;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    skyGroup.add(new THREE.Mesh(skyGeo, skyMat));

    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(10, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, depthWrite: false })
    );
    sunMesh.position.set(55, 88, -145);
    const sunHalo = new THREE.Mesh(
      new THREE.SphereGeometry(18, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.22, depthWrite: false })
    );
    sunHalo.position.copy(sunMesh.position);
    skyGroup.add(sunMesh, sunHalo);

    const cloudRing = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
    for (let i = 0; i < 16; i++) {
      const cl = new THREE.Group();
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(5.6, 10, 8), cloudMat);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(4.0, 10, 8), cloudMat);
      s2.position.set(4.3, -0.5, 0.4);
      const s3 = new THREE.Mesh(new THREE.SphereGeometry(3.6, 10, 8), cloudMat);
      s3.position.set(-4.1, -0.7, -0.3);
      const s4 = new THREE.Mesh(new THREE.SphereGeometry(3.1, 10, 8), cloudMat);
      s4.position.set(1.2, 2.2, -0.4);
      cl.add(s1, s2, s3, s4);
      const ang = (i / 16) * Math.PI * 2;
      const rad = 128 + (i % 3) * 18;
      cl.position.set(Math.cos(ang) * rad, 50 + (i % 4) * 9, Math.sin(ang) * rad);
      cl.scale.setScalar(0.85 + (i % 3) * 0.22);
      cloudRing.add(cl);
    }
    skyGroup.add(cloudRing);
    scene.add(skyGroup);

    // ---- 3D GAMEPLAY FX PARTICLES (Pickups, Dust, Snow Spray, Splashes, Sparks) ----
    const fxGroup = new THREE.Group();
    scene.add(fxGroup);
    const fxParticles = [];
    const fxBoxGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const fxMatCache = {};
    function getFxMat(hex) {
      if (!fxMatCache[hex]) {
        fxMatCache[hex] = new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.95 });
      }
      return fxMatCache[hex];
    }
    function spawnFxBurst(x, y, z, colors, count = 12, speed = 4.5, upBoost = 3.2, life = 0.65, scale = 1.0) {
      for (let i = 0; i < count; i++) {
        if (fxParticles.length > 140) break;
        const col = colors[i % colors.length];
        const m = new THREE.Mesh(fxBoxGeo, getFxMat(col).clone());
        m.position.set(x, y, z);
        m.scale.setScalar(scale * (0.7 + Math.random() * 0.7));
        const ang = Math.random() * Math.PI * 2;
        const spd = (0.4 + Math.random() * 0.85) * speed;
        fxGroup.add(m);
        fxParticles.push({
          mesh: m,
          vx: Math.cos(ang) * spd,
          vy: upBoost * (0.6 + Math.random() * 0.7),
          vz: Math.sin(ang) * spd,
          age: 0,
          life: life * (0.75 + Math.random() * 0.45),
          baseScale: m.scale.x
        });
      }
    }
    function updateFxParticles(dt) {
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.age += dt;
        p.vy -= 12.5 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += 7 * dt;
        p.mesh.rotation.y += 5 * dt;
        const remain = Math.max(0, 1 - p.age / p.life);
        p.mesh.scale.setScalar(p.baseScale * remain);
        p.mesh.material.opacity = remain;
        if (p.age >= p.life) {
          fxGroup.remove(p.mesh);
          p.mesh.material.dispose();
          fxParticles.splice(i, 1);
        }
      }
    }

    function applyWeatherTheme(mode) {
      // Keep a clean helper to restore solid sky background when leaving 2.5D pre-rendered house mode
      if (!(scene.background instanceof THREE.Color)) {
        scene.background = new THREE.Color(0x38bdf8);
      }
      skyGroup.visible = true;
      if (mode === 'snow') {
        scene.background.setHex(0x94a3b8);
        scene.fog.color.setHex(0xcbd5e1);
        scene.fog.density = 0.0058;
        skyMat.uniforms.topColor.value.setHex(0x475569);
        skyMat.uniforms.midColor.value.setHex(0x94a3b8);
        skyMat.uniforms.bottomColor.value.setHex(0xe2e8f0);
        sunMesh.visible = false;
        cloudMat.color.setHex(0xe2e8f0);
        hemiLight.color.setHex(0xe2e8f0);
        hemiLight.groundColor.setHex(0x64748b);
        dirLight.intensity = 0.95;
      } else if (mode === 'jungle') {
        scene.background.setHex(0x14532d);
        scene.fog.color.setHex(0x166534);
        scene.fog.density = 0.0034;
        skyMat.uniforms.topColor.value.setHex(0x0369a1);
        skyMat.uniforms.midColor.value.setHex(0x0f766e);
        skyMat.uniforms.bottomColor.value.setHex(0x15803d);
        sunMesh.visible = true;
        cloudMat.color.setHex(0xd1fae5);
        hemiLight.color.setHex(0x86efac);
        hemiLight.groundColor.setHex(0x052e16);
        dirLight.intensity = 1.12;
      } else if (mode === 'canyon') {
        scene.background.setHex(0x60a5fa);
        scene.fog.color.setHex(0xcbd5e1);
        scene.fog.density = 0.0018;
        skyMat.uniforms.topColor.value.setHex(0x1d4ed8);
        skyMat.uniforms.midColor.value.setHex(0x60a5fa);
        skyMat.uniforms.bottomColor.value.setHex(0xfef3c7);
        sunMesh.visible = true;
        cloudMat.color.setHex(0xffffff);
        hemiLight.color.setHex(0xe0f2fe);
        hemiLight.groundColor.setHex(0xb46a3c);
        dirLight.intensity = 1.35;
      } else if (mode === 'mountain') {
        scene.background.setHex(0x38bdf8);
        scene.fog.color.setHex(0x7dd3fc);
        scene.fog.density = 0.0030;
        skyMat.uniforms.topColor.value.setHex(0x0369a1);
        skyMat.uniforms.midColor.value.setHex(0x38bdf8);
        skyMat.uniforms.bottomColor.value.setHex(0xe0f2fe);
        sunMesh.visible = true;
        cloudMat.color.setHex(0xffffff);
        hemiLight.color.setHex(0xbae6fd);
        hemiLight.groundColor.setHex(0x365314);
        dirLight.intensity = 1.22;
      } else {
        scene.background.setHex(0x38bdf8);
        scene.fog.color.setHex(0x38bdf8);
        scene.fog.density = 0.0044;
        skyMat.uniforms.topColor.value.setHex(0x0284c7);
        skyMat.uniforms.midColor.value.setHex(0x38bdf8);
        skyMat.uniforms.bottomColor.value.setHex(0xbae6fd);
        sunMesh.visible = true;
        cloudMat.color.setHex(0xffffff);
        hemiLight.color.setHex(0x7dd3fc);
        hemiLight.groundColor.setHex(0x15803d);
        dirLight.intensity = 1.15;
      }
    }

    // Falling snow particles for snow levels 6-10
    const snowCount = 700;
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 44;
      snowPositions[i * 3 + 1] = Math.random() * 24;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 54;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowParticles = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.24, transparent: true, opacity: 0.88 })
    );
    snowParticles.visible = false;
    snowParticles.frustumCulled = false;
    scene.add(snowParticles);

    // ---- CELEBRATORY 3D FIREWORKS SYSTEM (For New Course Records!) ----
    const fireworkGroup = new THREE.Group();
    scene.add(fireworkGroup);
    const activeFireworks = [];
    const FW_COLORS = [0xfef08a, 0xf43f5e, 0x38bdf8, 0x4ade80, 0xc084fc, 0xf97316];

    function clearFireworks() {
      while (activeFireworks.length > 0) {
        const fw = activeFireworks.pop();
        fireworkGroup.remove(fw.points);
        fw.points.geometry.dispose();
        fw.points.material.dispose();
      }
    }

    function spawnFireworkBurst(cx, cy, cz) {
      const count = 72;
      const positions = new Float32Array(count * 3);
      const velocities = [];
      for (let i = 0; i < count; i++) {
        positions[i * 3] = cx;
        positions[i * 3 + 1] = cy;
        positions[i * 3 + 2] = cz;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const spd = 6.5 + Math.random() * 8.5;
        velocities.push({
          vx: Math.sin(phi) * Math.cos(theta) * spd,
          vy: Math.cos(phi) * spd + 2.5,
          vz: Math.sin(phi) * Math.sin(theta) * spd
        });
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      const mat = new THREE.PointsMaterial({
        color,
        size: 0.62,
        transparent: true,
        opacity: 1.0,
        depthWrite: false
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      fireworkGroup.add(points);
      activeFireworks.push({ points, velocities, age: 0, life: 1.55 });
      audio.fireworkPop();
    }

    function updateFireworks(dt) {
      for (let i = activeFireworks.length - 1; i >= 0; i--) {
        const fw = activeFireworks[i];
        fw.age += dt;
        const pos = fw.points.geometry.attributes.position.array;
        for (let j = 0; j < fw.velocities.length; j++) {
          const v = fw.velocities[j];
          v.vy -= 9.2 * dt;
          v.vx *= 0.985;
          v.vz *= 0.985;
          pos[j * 3] += v.vx * dt;
          pos[j * 3 + 1] += v.vy * dt;
          pos[j * 3 + 2] += v.vz * dt;
        }
        fw.points.geometry.attributes.position.needsUpdate = true;
        fw.points.material.opacity = Math.max(0, 1 - fw.age / fw.life);
        if (fw.age >= fw.life) {
          fireworkGroup.remove(fw.points);
          fw.points.geometry.dispose();
          fw.points.material.dispose();
          activeFireworks.splice(i, 1);
        }
      }
    }

    const textureCache = {};
    function getProceduralTexture(kind, repeatX = 1, repeatY = 1) {
      const key = `${kind}_${repeatX}_${repeatY}`;
      if (textureCache[key]) return textureCache[key];

      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = (kind === 'school_sign' || kind === 'finish_banner') ? 128 : 512;
      const ctx = canvas.getContext('2d');

      if (kind === 'grass') {
        ctx.fillStyle = '#22a647';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2400; i++) {
          const x = (i * 73) % 512;
          const y = (i * 137) % 512;
          ctx.fillStyle = i % 3 === 0 ? '#1b8a3b' : (i % 3 === 1 ? '#2ec258' : '#26b34d');
          ctx.fillRect(x, y, 4, 8);
        }
      } else if (kind === 'texas_sand') {
        ctx.fillStyle = '#d99b52';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2800; i++) {
          const x = (i * 83) % 512;
          const y = (i * 149) % 512;
          ctx.fillStyle = i % 4 === 0 ? '#e6b473' : (i % 4 === 1 ? '#c7833c' : (i % 4 === 2 ? '#b46a2c' : '#a15c24'));
          ctx.fillRect(x, y, 6, 6);
        }
      } else if (kind === 'canyon_rock') {
        ctx.fillStyle = '#c27b48';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2800; i++) {
          const x = (i * 79) % 512;
          const y = (i * 137) % 512;
          ctx.fillStyle = i % 4 === 0 ? '#d49a6a' : (i % 4 === 1 ? '#9e5330' : (i % 4 === 2 ? '#b8683d' : '#8a4326'));
          ctx.fillRect(x, y, 7, 5);
        }
      } else if (kind === 'canyon_strata') {
        // Photorealistic horizontal Grand Canyon sedimentary rock bands + vertical erosion fissures!
        const palette = [
          '#d9a473', '#c67d4b', '#a85332', '#e2bc8e', '#8e3d24',
          '#b96a42', '#7e4a38', '#cfa074', '#9a472b', '#dfc09a'
        ];
        let y = 0;
        let bandIdx = 0;
        while (y < 512) {
          const h = 6 + ((bandIdx * 11) % 18);
          ctx.fillStyle = palette[bandIdx % palette.length];
          ctx.fillRect(0, y, 512, h);
          // Subtle horizontal ledge shadow line between geological strata
          ctx.fillStyle = 'rgba(42, 18, 10, 0.24)';
          ctx.fillRect(0, y + h - 2, 512, 2);
          ctx.fillStyle = 'rgba(255, 236, 210, 0.16)';
          ctx.fillRect(0, y, 512, 2);
          y += h;
          bandIdx++;
        }
        // Vertical erosion gullies & rocky cliff crevices
        for (let i = 0; i < 42; i++) {
          const cx = (i * 37) % 512;
          const cw = 3 + (i % 7);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(45, 20, 12, 0.18)' : 'rgba(255, 230, 195, 0.12)';
          ctx.fillRect(cx, 0, cw, 512);
        }
        // Fine sandstone rock grain
        for (let i = 0; i < 2200; i++) {
          const rx = (i * 97) % 512;
          const ry = (i * 163) % 512;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(50, 22, 12, 0.14)' : 'rgba(255, 238, 214, 0.14)';
          ctx.fillRect(rx, ry, 4, 3);
        }
      } else if (kind === 'jungle_bridge') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, 0, 512, 512);
        for (let y = 0; y < 512; y += 32) {
          ctx.fillStyle = (y / 32) % 2 === 0 ? '#92400e' : '#854d0e';
          ctx.fillRect(8, y + 3, 496, 26);
          ctx.fillStyle = '#451a03';
          ctx.fillRect(0, y, 512, 3);
        }
        // Rope side edges
        ctx.fillStyle = '#d97706';
        ctx.fillRect(0, 0, 14, 512);
        ctx.fillRect(498, 0, 14, 512);
      } else if (kind === 'woven_rug') {
        // Concept A warm cream & sky-blue patterned woven living room rug with diamond center & woven border!
        ctx.fillStyle = '#e7dec8';
        ctx.fillRect(0, 0, 512, 512);
        // Outer woven border
        ctx.strokeStyle = '#6096ba';
        ctx.lineWidth = 26;
        ctx.strokeRect(36, 36, 440, 440);
        ctx.strokeStyle = '#d4a373';
        ctx.lineWidth = 10;
        ctx.strokeRect(64, 64, 384, 384);
        // Subtle diamond trellis pattern inside
        ctx.strokeStyle = 'rgba(96, 150, 186, 0.35)';
        ctx.lineWidth = 4;
        for (let i = -512; i < 1024; i += 48) {
          ctx.beginPath(); ctx.moveTo(i, 76); ctx.lineTo(i + 360, 436); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(i, 436); ctx.lineTo(i + 360, 76); ctx.stroke();
        }
        // Soft woven fabric grain
        for (let i = 0; i < 1400; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(90,70,50,0.06)';
          ctx.fillRect((i * 73) % 512, (i * 139) % 512, 6, 2);
        }
      } else if (kind === 'jungle_floor') {
        ctx.fillStyle = '#064e3b';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 4200; i++) {
          const x = (i * 83) % 512;
          const y = (i * 149) % 512;
          ctx.fillStyle = i % 5 === 0 ? '#052e16' : (i % 5 === 1 ? '#14532d' : (i % 5 === 2 ? '#166534' : (i % 5 === 3 ? '#15803d' : '#22c55e')));
          ctx.fillRect(x, y, 3, 11 + (i % 6));
        }
      } else if (kind === 'racing_tape') {
        // Classic bright red & white diagonal MTB downhill course tape!
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = '#ef4444';
        for (let sx = -512; sx < 1024; sx += 128) {
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + 64, 0);
          ctx.lineTo(sx - 64, 512);
          ctx.lineTo(sx - 128, 512);
          ctx.closePath();
          ctx.fill();
        }
      } else if (kind === 'jungle_lagoon') {
        const grad = ctx.createLinearGradient(0, 0, 0, 512);
        grad.addColorStop(0.0, '#0f766e');
        grad.addColorStop(0.5, '#14b8a6');
        grad.addColorStop(1.0, '#0f766e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 80; i++) {
          const x = (i * 67) % 512;
          const y = 40 + ((i * 53) % 432);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(94, 234, 212, 0.35)' : 'rgba(204, 251, 241, 0.25)';
          ctx.fillRect(x, y, 42 + (i % 4) * 18, 4);
        }
      } else if (kind === 'flowing_river') {
        // Rich blue Colorado-style canyon river with horizontal left-to-right current streaks & rapids!
        const grad = ctx.createLinearGradient(0, 0, 0, 512);
        grad.addColorStop(0.0, '#0284c7');
        grad.addColorStop(0.25, '#0369a1');
        grad.addColorStop(0.5, '#0ea5e9');
        grad.addColorStop(0.75, '#0369a1');
        grad.addColorStop(1.0, '#0284c7');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 512);
        // Flowing horizontal current ribbons
        for (let i = 0; i < 95; i++) {
          const x = (i * 67) % 512;
          const y = (i * 53) % 512;
          const w = 48 + (i % 5) * 26;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(224, 242, 254, 0.45)' : 'rgba(56, 189, 248, 0.38)';
          ctx.fillRect(x, y, w, 4 + (i % 3) * 2);
        }
        // White-water foam streaks strictly inside the center of the flow (no bright edge lines!)
        for (let i = 0; i < 40; i++) {
          const x = (i * 89) % 512;
          const y = 72 + ((i * 71) % 368);
          ctx.fillStyle = 'rgba(224, 242, 254, 0.45)';
          ctx.fillRect(x, y, 28 + (i % 4) * 14, 3);
        }
      } else if (kind === 'alpine_grass') {
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2600; i++) {
          const x = (i * 83) % 512;
          const y = (i * 149) % 512;
          ctx.fillStyle = i % 4 === 0 ? '#4d7c0f' : (i % 4 === 1 ? '#365314' : (i % 4 === 2 ? '#65a30d' : '#57534e'));
          ctx.fillRect(x, y, 5, 7);
        }
      } else if (kind === 'dirt_trail') {
        // Rich painted dirt rally trail with soft earth tone gradients, packed wheel ruts & organic round pebbles (no grid dots!)
        const bgGrad = ctx.createLinearGradient(0, 0, 512, 0);
        bgGrad.addColorStop(0, '#7c5333');
        bgGrad.addColorStop(0.08, '#a67449');
        bgGrad.addColorStop(0.5, '#b88352');
        bgGrad.addColorStop(0.92, '#a67449');
        bgGrad.addColorStop(1, '#7c5333');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 512, 512);
        // Soft longitudinal wheel ruts & packed earth streaks
        [84, 196, 316, 428].forEach(tx => {
          const rutG = ctx.createLinearGradient(tx - 28, 0, tx + 28, 0);
          rutG.addColorStop(0, 'rgba(92, 56, 28, 0)');
          rutG.addColorStop(0.5, 'rgba(92, 56, 28, 0.24)');
          rutG.addColorStop(1, 'rgba(92, 56, 28, 0)');
          ctx.fillStyle = rutG;
          ctx.fillRect(tx - 28, 0, 56, 512);
        });
        // Soft organic dusty patches
        let rng = 4213;
        const nextR = () => { rng = (rng * 16807) % 2147483647; return (rng - 1) / 2147483646; };
        for (let i = 0; i < 420; i++) {
          const x = nextR() * 512, y = nextR() * 512;
          const rx = 10 + nextR() * 26, ry = 18 + nextR() * 44;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(218, 178, 126, 0.14)' : 'rgba(105, 65, 34, 0.12)';
          ctx.beginPath();
          ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle scattered round gravel pebbles
        for (let i = 0; i < 900; i++) {
          const x = nextR() * 512, y = nextR() * 512;
          const r = 1.1 + nextR() * 2.4;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(90, 58, 32, 0.45)' : (i % 3 === 1 ? 'rgba(214, 192, 162, 0.38)' : 'rgba(148, 138, 126, 0.35)');
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === 'snow') {
        // Soft painted winter snow with gentle wind-swept drifts, pale-blue shadow hollows & subtle sparkles
        ctx.fillStyle = '#e8f0f8';
        ctx.fillRect(0, 0, 512, 512);
        let rng = 9137;
        const nextR = () => { rng = (rng * 16807) % 2147483647; return (rng - 1) / 2147483646; };
        // Soft pillowy snowdrifts (cool blue-grey shadow undersides + sunlit white crests)
        for (let i = 0; i < 42; i++) {
          const cx = nextR() * 512;
          const cy = nextR() * 512;
          const rx = 38 + nextR() * 68;
          const ry = 18 + nextR() * 34;
          const g = ctx.createRadialGradient(cx, cy - ry * 0.18, rx * 0.1, cx, cy, rx);
          if (i % 2 === 0) {
            g.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
            g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          } else {
            g.addColorStop(0, 'rgba(148, 179, 212, 0.28)');
            g.addColorStop(1, 'rgba(148, 179, 212, 0)');
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, (nextR() - 0.5) * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle wind-carved snow ripples
        ctx.lineCap = 'round';
        for (let i = 0; i < 26; i++) {
          const x0 = nextR() * 440;
          const y0 = nextR() * 512;
          const w = 55 + nextR() * 90;
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(154, 184, 216, 0.32)' : 'rgba(255, 255, 255, 0.65)';
          ctx.lineWidth = 3 + nextR() * 4;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.quadraticCurveTo(x0 + w * 0.5, y0 - 8 + nextR() * 16, x0 + w, y0 + 2);
          ctx.stroke();
        }
        // Fine powdery snow grain & icy crystal sparkles
        for (let i = 0; i < 1800; i++) {
          const x = nextR() * 512;
          const y = nextR() * 512;
          ctx.fillStyle = i % 4 === 0 ? 'rgba(255, 255, 255, 0.92)' : (i % 4 === 1 ? 'rgba(148, 179, 212, 0.28)' : 'rgba(219, 234, 254, 0.45)');
          ctx.fillRect(x, y, i % 9 === 0 ? 3 : 4, i % 9 === 0 ? 3 : 4);
        }
      } else if (kind === 'wood') {
        ctx.fillStyle = '#7c4a26';
        ctx.fillRect(0, 0, 512, 512);
        for (let r = 0; r < 8; r++) {
          const y = r * 64;
          ctx.fillStyle = r % 2 === 0 ? '#8a542d' : '#734422';
          ctx.fillRect(0, y, 512, 60);
          ctx.fillStyle = '#4e2c15';
          ctx.fillRect(0, y + 60, 512, 4);
        }
      } else if (kind === 'bath_tile') {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#f8fafc' : '#38bdf8';
            ctx.fillRect(c * 64, r * 64, 64, 64);
          }
        }
      } else if (kind === 'kitchen_tile') {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#fef3c7' : '#f59e0b';
            ctx.fillRect(c * 64, r * 64, 64, 64);
          }
        }
      } else if (kind === 'table_runner') {
        ctx.fillStyle = '#fef2f2';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = '#ef4444';
        for (let i = 0; i < 8; i++) ctx.fillRect(i * 64, 0, 32, 512);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.45)';
        for (let j = 0; j < 8; j++) ctx.fillRect(0, j * 64, 512, 32);
      } else if (kind === 'asphalt') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2200; i++) {
          const x = (i * 97) % 512;
          const y = (i * 193) % 512;
          ctx.fillStyle = i % 2 === 0 ? '#475569' : '#1e293b';
          ctx.fillRect(x, y, 3, 3);
        }
        ctx.fillStyle = 'rgba(248, 250, 252, 0.72)';
        ctx.fillRect(14, 0, 12, 512);
        ctx.fillRect(486, 0, 12, 512);
      } else if (kind === 'pavement') {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(0, 0, 512, 512);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 5;
        for (let y = 0; y < 512; y += 128) ctx.strokeRect(4, y + 4, 504, 120);
      } else if (kind === 'center_dash') {
        ctx.clearRect(0, 0, 512, 512);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(64, 80, 384, 280);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.fillRect(100, 88, 70, 264);
      } else if (kind === 'ramp_arrow') {
        ctx.fillStyle = '#f97316';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 36, 512);
        ctx.fillRect(476, 0, 36, 512);
        ctx.fillStyle = '#fef08a';
        for (let y = 130; y <= 410; y += 140) {
          ctx.beginPath();
          ctx.moveTo(256, y - 75);
          ctx.lineTo(410, y + 25);
          ctx.lineTo(355, y + 55);
          ctx.lineTo(256, y - 10);
          ctx.lineTo(157, y + 55);
          ctx.lineTo(102, y + 25);
          ctx.closePath();
          ctx.fill();
        }
      } else if (kind === 'speed_bump') {
        // Full-width residential tarmac speed hump spanning both road lanes with white chevrons & yellow/black kerb ends
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, 512, 512);
        // Subtle asphalt grain
        for (let i = 0; i < 1600; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.12)';
          ctx.fillRect((i * 73) % 512, (i * 139) % 512, 4, 4);
        }
        // Yellow/black kerb side borders on the far left & right road edges
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, 18, 512);
        ctx.fillRect(494, 0, 18, 512);
        ctx.fillStyle = '#1e293b';
        for (let y = 0; y < 512; y += 64) {
          ctx.fillRect(0, y, 18, 32);
          ctx.fillRect(494, y, 18, 32);
        }
        // Subtle dashed yellow center line running over the middle of the speed bump
        ctx.fillStyle = 'rgba(250, 204, 21, 0.85)';
        ctx.fillRect(250, 32, 12, 180);
        ctx.fillRect(250, 296, 12, 180);
        // Crisp white triangular speed-hump chevrons across BOTH lanes (left lane + right lane)
        ctx.fillStyle = '#f8fafc';
        [88, 178, 334, 424].forEach(cx => {
          ctx.beginPath();
          ctx.moveTo(cx, 72);
          ctx.lineTo(cx + 34, 224);
          ctx.lineTo(cx - 34, 224);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(cx, 286);
          ctx.lineTo(cx + 34, 438);
          ctx.lineTo(cx - 34, 438);
          ctx.closePath();
          ctx.fill();
        });
      } else if (kind === 'speed_bump_snow') {
        // Full-width residential speed bump covered in a cozy blanket of winter snow with frosted chevrons peeking through
        ctx.fillStyle = '#e6eff8';
        ctx.fillRect(0, 0, 512, 512);
        // Subtle kerb edges peeking out along the outer sides under the snow
        ctx.fillStyle = 'rgba(250, 204, 21, 0.72)';
        ctx.fillRect(0, 0, 18, 512);
        ctx.fillRect(494, 0, 18, 512);
        ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
        for (let y = 0; y < 512; y += 64) {
          ctx.fillRect(0, y, 18, 32);
          ctx.fillRect(494, y, 18, 32);
        }
        // Faint snow-dusted yellow center dash
        ctx.fillStyle = 'rgba(250, 204, 21, 0.42)';
        ctx.fillRect(250, 32, 12, 180);
        ctx.fillRect(250, 296, 12, 180);
        // Soft pale-blue winter snow-drift shading across the curved hump
        let rng = 5521;
        const nextR = () => { rng = (rng * 16807) % 2147483647; return (rng - 1) / 2147483646; };
        for (let i = 0; i < 30; i++) {
          const cx = nextR() * 512, cy = nextR() * 512;
          const rx = 36 + nextR() * 64, ry = 18 + nextR() * 34;
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
          g.addColorStop(0, i % 2 === 0 ? 'rgba(255, 255, 255, 0.82)' : 'rgba(148, 179, 212, 0.30)');
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle darker tarmac shadows + frosted white chevrons across BOTH lanes
        [88, 178, 334, 424].forEach(cx => {
          ctx.fillStyle = 'rgba(100, 116, 139, 0.28)';
          ctx.beginPath();
          ctx.moveTo(cx, 68); ctx.lineTo(cx + 38, 228); ctx.lineTo(cx - 38, 228); ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(cx, 282); ctx.lineTo(cx + 38, 442); ctx.lineTo(cx - 38, 442); ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.beginPath();
          ctx.moveTo(cx, 78); ctx.lineTo(cx + 30, 218); ctx.lineTo(cx - 30, 218); ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(cx, 292); ctx.lineTo(cx + 30, 432); ctx.lineTo(cx - 30, 432); ctx.closePath(); ctx.fill();
        });
        for (let i = 0; i < 900; i++) {
          ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(148, 179, 212, 0.22)';
          ctx.fillRect(nextR() * 512, nextR() * 512, 4, 4);
        }
      } else if (kind === 'slow_sign') {
        // Bright yellow roadside warning sign saying "SLOW" with a crisp speed-hump pictogram!
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, 512, 512);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 26;
        ctx.strokeRect(24, 24, 464, 464);
        // Cute speed-bump hump icon at top
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(78, 218, 356, 28);
        ctx.beginPath();
        ctx.arc(256, 222, 92, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        // Bold "SLOW" lettering below
        ctx.font = '900 132px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLOW', 256, 372);
      } else if (kind === 'roadworks_plate') {
        // Ribbed steel roadworks trench ramp plate with yellow/black hazard edges & subtle directional chevron
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 0, 512, 512);
        // Anti-slip diamond-plate ribs
        ctx.fillStyle = 'rgba(226, 232, 240, 0.22)';
        for (let y = 16; y < 512; y += 28) {
          ctx.fillRect(44, y, 424, 6);
        }
        // Yellow & dark-slate hazard side stripes
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(0, 0, 42, 512);
        ctx.fillRect(470, 0, 42, 512);
        ctx.fillStyle = '#1e293b';
        for (let y = -40; y < 560; y += 64) {
          ctx.beginPath();
          ctx.moveTo(0, y); ctx.lineTo(42, y + 24); ctx.lineTo(42, y + 54); ctx.lineTo(0, y + 30);
          ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(470, y); ctx.lineTo(512, y + 24); ctx.lineTo(512, y + 54); ctx.lineTo(470, y + 30);
          ctx.closePath(); ctx.fill();
        }
        // Stenciled white forward arrow in center
        ctx.fillStyle = 'rgba(254, 249, 195, 0.88)';
        for (let y = 175; y <= 375; y += 165) {
          ctx.beginPath();
          ctx.moveTo(256, y - 68);
          ctx.lineTo(368, y + 18);
          ctx.lineTo(324, y + 42);
          ctx.lineTo(256, y - 14);
          ctx.lineTo(188, y + 42);
          ctx.lineTo(144, y + 18);
          ctx.closePath();
          ctx.fill();
        }
      } else if (kind === 'dirt_ramp') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(28, 0, 456, 512);
        for (let i = 0; i < 1600; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#b45309' : '#451a03';
          ctx.fillRect((i * 73) % 512, (i * 139) % 512, 5, 5);
        }
        ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
        for (let y = 140; y <= 400; y += 130) {
          ctx.beginPath();
          ctx.moveTo(256, y - 62);
          ctx.lineTo(385, y + 20);
          ctx.lineTo(340, y + 48);
          ctx.lineTo(256, y - 8);
          ctx.lineTo(172, y + 48);
          ctx.lineTo(127, y + 20);
          ctx.closePath();
          ctx.fill();
        }
      } else if (kind === 'brick') {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(0, 0, 512, 512);
        for (let row = 0; row < 16; row++) {
          const y = row * 32;
          const off = (row % 2) * 32;
          for (let col = -1; col < 9; col++) {
            const rCol = 168 + ((row * 13 + col * 29) % 26);
            ctx.fillStyle = `rgb(${rCol}, 54, 44)`;
            ctx.fillRect(col * 64 + off + 3, y + 3, 58, 26);
          }
        }
      } else if (kind === 'school_sign') {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, 496, 112);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 46px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUNNYVALE SCHOOL', 256, 66);
      } else if (kind === 'finish_banner') {
        for (let c = 0; c < 16; c++) {
          for (let r = 0; r < 4; r++) {
            ctx.fillStyle = (c + r) % 2 === 0 ? '#ffffff' : '#0f172a';
            ctx.fillRect(c * 32, r * 32, 32, 32);
          }
        }
        ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
        ctx.fillRect(96, 22, 320, 84);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(96, 22, 320, 84);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 52px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FINISH!', 256, 66);
      } else if (kind === 'ice_sign') {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, 512, 512);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 28;
        ctx.strokeRect(20, 20, 472, 472);
        // Red warning triangle with snowflake
        ctx.beginPath();
        ctx.moveTo(256, 56);
        ctx.lineTo(356, 212);
        ctx.lineTo(156, 212);
        ctx.closePath();
        ctx.fillStyle = '#fef08a';
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.strokeStyle = '#dc2626';
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❄', 256, 158);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 82px Fredoka, sans-serif';
        ctx.fillText('WARNING', 256, 305);
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 108px Fredoka, sans-serif';
        ctx.fillText('ICE!', 256, 412);
      } else if (kind === 'tv_screen') {
        const sky = ctx.createLinearGradient(0, 0, 0, 320);
        sky.addColorStop(0, '#0284c7');
        sky.addColorStop(1, '#7dd3fc');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 512, 320);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(0, 290, 512, 222);
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(110, 110, 54, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(330, 115, 36, 0, Math.PI * 2);
        ctx.arc(370, 105, 44, 0, Math.PI * 2);
        ctx.arc(415, 120, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(0, 418, 512, 94);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 42px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MORNING NEWS 7:45', 256, 466);
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = 4;
      textureCache[key] = tex;
      return tex;
    }

    function makeMat(color, roughness = 0.75, metalness = 0.05) {
      return new THREE.MeshStandardMaterial({ color, roughness, metalness });
    }

    function makeGlossyMat(color, roughness = 0.2, metalness = 0.3) {
      return new THREE.MeshStandardMaterial({ color, roughness, metalness });
    }

    // =========================================================================
    // 4. ROAD HEIGHT (HILLS & 1260m MOUNTAIN DOWNHILL) & CURVED ROAD MATH
    // =========================================================================
    const LANES = [-4.5, -1.65, 1.65, 4.5];
    const RACE_LANES = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];
    const TURN_RADIUS = 10.0;

    function getActiveLanes() {
      return state.isMountainRace ? RACE_LANES : LANES;
    }

    function isLevelLocked(lv) {
      if (!lv) return false;
      if (lv.requiresPrevLevel && !saveData.clearedLevels.includes(lv.requiresPrevLevel)) return true;
      if (lv.requiresBike && !saveData.ownedBikes.includes(lv.requiresBike)) return true;
      if (lv.requiresTimeTrialUnder) {
        const bestTT = saveData.bestTimes ? saveData.bestTimes[11] : undefined;
        if (!(typeof bestTT === 'number' && bestTT < lv.requiresTimeTrialUnder)) return true;
      }
      return false;
    }

    const state = {
      mode: 'menu',
      prevMode: 'house',
      levelIndex: 0,
      isMountain: false,
      isMountainRace: false,
      isCanyon: false,
      isJungle: false,
      conceptA: false,
      cliffLaunched: false,
      riverLaunched: false,
      riverJumpLane: 2,
      pupFloatT: 0,
      canyonBirds: [],
      jungleBoulders: [],
      jungleMonkeys: [],
      junglePanthers: [],
      jungleSnakes: [],
      jungleElephants: [],
      jungleTigers: [],
      jungleGorilla: null,
      jungleCrocs: [],
      riverRipples: [],
      riverCurve: null,
      fishermanBobber: null,
      crossRiverMat: null,
      lastRunWon: false,
      routeLength: 145,
      hillAmp: 0,
      timeLeft: 58,
      elapsedTime: 0,
      paused: false,
      fireworksActive: false,
      fireworkSpawnTimer: 0,
      tasks: { teeth: false, bag: false, breakfast: false },
      houseColliders: [],
      taskMeshes: {},
      exitRing: null,
      player: null,
      playerX: -3.2,
      playerZ: -2.4,
      playerRot: 0,
      puppy: null,
      puppyStolenKind: null,
      puppyState: {
        onBed: true,
        hopping: false,
        hopT: 0,
        stealing: false,
        wpIdx: 0,
        stuckTimer: 0,
        mouthProp: null,
        x: -4.45,
        y: 0.78,
        z: -4.2,
        rot: 0.35
      },
      bikeRig: null,
      bikeLane: 2,
      bikeX: 1.65,
      bikeY: 0,
      bikeZ: 0,
      bikeVelY: 0,
      bikeSpeed: 9.4,
      fromRampJump: false,
      landingGraceTimer: 0,
      roofBounceWindow: 0,
      roofBounceCooldown: 0,
      bikeShadow: null,
      pedaling: false,
      pedalBoostTimer: 0,
      stunTimer: 0,
      invulnTimer: 0,
      slowTimer: 0,
      cars: [],
      prams: [],
      snowmen: [],
      ramps: [],
      puddles: [],
      trailTrees: [],
      fallenLogs: [],
      trailBear: null,
      hikers: [],
      aiRacers: [],
      podiumScene: null,
      dogWalker: null,
      schoolStar: null,
      schoolFriends: [],
      windowWavers: []
    };

    function getRoadHeight(z) {
      if (state.isJungle) {
        const d = Math.max(0, Math.min(state.routeLength, -z));
        // Smooth lush jungle hillside descent (0m -> 740m): 58m down to 0m, then flat jungle river valley!
        if (d < 740) {
          const u = d / 740;
          const smooth = 1 - (3 * u * u - 2 * u * u * u);
          return smooth * 58.0 + Math.sin(u * Math.PI) * Math.sin(d * 0.032) * 1.2;
        }
        return 0.0;
      }
      if (state.isCanyon) {
        const L = state.routeLength;
        const d = Math.max(0, Math.min(L, -z));
        // Upper canyon plateau (0m -> 420m): 220m down to 175m
        if (d <= 420) {
          const u = d / 420;
          return 220.0 - u * 45.0 + Math.sin(d * 0.04) * 1.1;
        }
        // Canyon cliff chasm (420m -> 490m): sheer 80m drop to 95m lower canyon floor
        if (d < 490) {
          return 95.0;
        }
        // Lower canyon floor (490m -> 810m): descends from 95m down to 0m, then flattens out before the river & stays flat to the finish!
        if (d >= 810) {
          return 0.0;
        }
        const u2 = Math.max(0, Math.min(1, (d - 490) / (810 - 490)));
        const smooth = 1 - (3 * u2 * u2 - 2 * u2 * u2 * u2);
        const waveEnv = Math.sin(u2 * Math.PI);
        return smooth * 95.0 + waveEnv * (Math.sin(d * 0.036) * 1.2);
      }
      if (state.isMountain) {
        const L = state.routeLength;
        const d = Math.max(0, Math.min(L, -z));
        // Smooth epic downhill descent from 165m alpine summit down to 0m valley finish over 1260m
        const u = Math.max(0, Math.min(1, (d - 4) / (L - 36)));
        const smoothSlope = 1 - (3 * u * u - 2 * u * u * u);
        const baseH = smoothSlope * 165.0;
        const waveEnv = Math.sin(u * Math.PI);
        const waves = waveEnv * (Math.sin(d * 0.036) * 2.1 + Math.sin(d * 0.082) * 0.85);
        return baseH + waves;
      }
      if (state.hillAmp <= 0.01) return 0;
      const dist = Math.max(0, -z);
      const startBlend = Math.min(1, Math.max(0, (dist - 10) / 22));
      const endBlend = Math.min(1, Math.max(0, (state.routeLength - 22 - dist) / 26));
      const env = startBlend * endBlend;
      return env * state.hillAmp * (Math.sin(dist * 0.042) * 0.68 + Math.sin(dist * 0.095 + 0.8) * 0.32);
    }

    function getRoadSlope(z) {
      const eps = 0.6;
      const h1 = getRoadHeight(z + eps);
      const h2 = getRoadHeight(z - eps);
      return Math.atan2(h2 - h1, eps * 2);
    }

    function getJungleBridgeInfo(x, z) {
      if (!state.isJungle || Math.abs(x) > 3.35 || z > -822.5 || z < -853.5) {
        return { onBridge: false, height: 0, slope: 0 };
      }
      if (z >= -838) {
        const u = Math.max(0, Math.min(1, (-822.5 - z) / 15.5));
        return { onBridge: true, height: u * 2.2, slope: 0.24 };
      }
      const u = Math.max(0, Math.min(1, (z - (-853.5)) / 15.5));
      return { onBridge: true, height: u * 2.2, slope: -0.24 };
    }

    function getCarPathInfo(laneIdx) {
      const laneX = LANES[laneIdx];
      const turnStartZ = -state.routeLength + 17.5;
      const straightStart = 16;
      const L1 = straightStart - turnStartZ;
      const rLane = TURN_RADIUS + laneX;
      const L2 = (Math.PI / 2) * rLane;
      const L3 = 44;
      return {
        laneX,
        turnStartZ,
        straightStart,
        cx: -TURN_RADIUS,
        cz: turnStartZ,
        rLane,
        L1,
        L2,
        L3,
        total: L1 + L2 + L3
      };
    }

    function sampleCarPath(s, laneIdx, dir) {
      const info = getCarPathInfo(laneIdx);
      let x, z, rotY;
      let onStraight = false;
      if (s <= info.L1) {
        x = info.laneX;
        z = info.straightStart - s;
        rotY = 0;
        onStraight = true;
      } else if (s <= info.L1 + info.L2) {
        const theta = (s - info.L1) / info.rLane;
        x = info.cx + info.rLane * Math.cos(theta);
        z = info.cz - info.rLane * Math.sin(theta);
        rotY = theta;
      } else {
        const u = s - (info.L1 + info.L2);
        x = info.cx - u;
        z = info.cz - info.rLane;
        rotY = Math.PI / 2;
      }
      if (dir < 0) rotY += Math.PI;
      const y = onStraight ? getRoadHeight(z) : 0;
      const slope = onStraight ? (dir > 0 ? getRoadSlope(z) : -getRoadSlope(z)) : 0;
      return { x, y, z, rotY, slope };
    }

    function buildHillRibbon(width, zFrom, zTo, yOff, mat, xOffset = 0, segOverride = null) {
      const len = Math.abs(zFrom - zTo);
      const segs = segOverride || Math.max(8, Math.ceil(len / 2.2));
      const positions = [];
      const uvs = [];
      const indices = [];
      const halfW = width / 2;

      for (let i = 0; i <= segs; i++) {
        const frac = i / segs;
        const z = zFrom + (zTo - zFrom) * frac;
        const y = getRoadHeight(z) + yOff;
        positions.push(xOffset - halfW, y, z);
        uvs.push(0, frac);
        positions.push(xOffset + halfW, y, z);
        uvs.push(1, frac);
      }
      for (let i = 0; i < segs; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      return mesh;
    }

    // Flicker-free flanking alpine mountainside ribbon that meets the dirt trail cleanly at its edge
    // with ZERO overlapping triangles underneath the trail!
    function buildMountainBankRibbon(side, innerEdgeX, width, outerRise, zFrom, zTo, segs, mat) {
      const positions = [];
      const uvs = [];
      const indices = [];
      const xLeft = side < 0 ? (innerEdgeX - width) : innerEdgeX;
      const xRight = side < 0 ? innerEdgeX : (innerEdgeX + width);

      for (let i = 0; i <= segs; i++) {
        const frac = i / segs;
        const z = zFrom + (zTo - zFrom) * frac;
        const roadY = getRoadHeight(z);
        const yLeft = side < 0 ? (roadY + outerRise) : (roadY - 0.04);
        const yRight = side < 0 ? (roadY - 0.04) : (roadY + outerRise);
        positions.push(xLeft, yLeft, z);
        uvs.push(0, frac);
        positions.push(xRight, yRight, z);
        uvs.push(1, frac);
      }
      for (let i = 0; i < segs; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      return mesh;
    }

    // Flicker-free Alpine Mountain Peak (stacked frustum rock base + snow cap cone — ZERO coplanar faces!)
    function createAlpinePeak3D(peakR, peakH, rockMat, snowCapMat) {
      const peak = new THREE.Group();
      const baseH = peakH * 0.62;
      const capH = peakH * 0.38;
      const midR = peakR * 0.38;

      const rockBase = new THREE.Mesh(
        new THREE.CylinderGeometry(midR, peakR, baseH, 7, 1, false),
        rockMat
      );
      rockBase.position.y = baseH * 0.5;

      const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(midR + 0.02, capH, 7, 1, false),
        snowCapMat
      );
      snowCap.position.y = baseH + capH * 0.5;

      peak.add(rockBase, snowCap);
      return peak;
    }

    // =========================================================================
    // 5. CHARACTER, PUPPY, BIKES (INCLUDING MOUNTAIN BIKE!), VEHICLES & PROPS
    // =========================================================================
    // Option 1: Modern Low-Poly Stylized faceted material helper
    function makeStylizedMat(color, roughness = 0.72, metalness = 0.04) {
      return new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true });
    }

    // Shared Option 1 stylized hoodie torso (crisp 10-sided faceted silhouette with hem & chest taper)
    const TORSO_LATHE_PTS = [
      new THREE.Vector2(0.01, -0.28),
      new THREE.Vector2(0.225, -0.27),
      new THREE.Vector2(0.238, -0.18),
      new THREE.Vector2(0.215, 0.02),
      new THREE.Vector2(0.228, 0.17),
      new THREE.Vector2(0.212, 0.255),
      new THREE.Vector2(0.145, 0.285),
      new THREE.Vector2(0.01, 0.29)
    ];
    const HIGH_POLY_TORSO_GEO = new THREE.LatheGeometry(TORSO_LATHE_PTS, 20);

    // Smooth realistic egg-shaped head geometry (fuller cranium at top, gentle tapered chin at bottom)
    function createEggHeadGeo() {
      const geo = new THREE.SphereGeometry(0.225, 28, 22);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ny = y / 0.225; // -1 (chin) to +1 (crown)
        // Subtle egg taper: slightly narrower at chin, slightly fuller at cranium
        const eggFactor = 1.0 + ny * 0.09;
        pos.setXYZ(i, x * 0.89 * eggFactor, y * 1.11, z * 0.94 * eggFactor);
      }
      geo.computeVertexNormals();
      return geo;
    }
    const EGG_HEAD_GEO = createEggHeadGeo();

    function buildSculptedHair(style, colorHex, withHelmet = false) {
      const grp = new THREE.Group();
      const hMat = makeMat(colorHex, 0.65, 0.04);

      // Keep hair tucked cleanly under the helmet when riding so nothing pokes through
      if (withHelmet) {
        if (style === 'ponytail') {
          const tie = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.02, 8, 12), makeMat(0xec4899, 0.5));
          tie.position.set(0, -0.01, -0.225);
          const tail = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), hMat);
          tail.scale.set(0.75, 1.75, 0.85);
          tail.position.set(0, -0.13, -0.285);
          tail.rotation.x = 0.38;
          grp.add(tie, tail);
        } else if (style === 'bob') {
          const backBob = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.235, 0.16, 18, 1, false, Math.PI * 0.5, Math.PI * 1.0), hMat);
          backBob.position.set(0, -0.08, -0.02);
          grp.add(backBob);
        }
        return grp;
      }

      // Clean smooth round hair cap tilted back (-0.30 rad) so the front rim sits cleanly ABOVE the eyebrows!
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.240, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.48), hMat);
      cap.scale.set(0.95, 1.08, 0.98);
      cap.position.set(0, 0.055, -0.015);
      cap.rotation.x = -0.32;
      grp.add(cap);

      // Neat side hair tucked behind the ears
      [-0.182, 0.182].forEach(sx => {
        const side = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 10), hMat);
        side.scale.set(0.55, 1.25, 0.95);
        side.position.set(sx, 0.03, -0.035);
        grp.add(side);
      });

      // Subtle, flush rounded fringe blending cleanly into the upper hairline (well above eyebrows!)
      const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.145, 20, 14), hMat);
      fringe.scale.set(1.18, 0.28, 0.42);
      fringe.position.set(0, 0.175, 0.135);
      fringe.rotation.x = -0.18;
      grp.add(fringe);

      if (style === 'spiky') {
        for (let i = 0; i < 6; i++) {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 8), hMat);
          spike.position.set((i - 2.5) * 0.058, 0.28, -0.02 + (i % 2) * 0.06);
          spike.rotation.z = -(i - 2.5) * 0.16;
          grp.add(spike);
        }
      } else if (style === 'ponytail') {
        const tie = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.02, 8, 12), makeMat(0xec4899, 0.5));
        tie.position.set(0, 0.09, -0.23);
        const tail = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), hMat);
        tail.scale.set(0.75, 1.75, 0.85);
        tail.position.set(0, -0.03, -0.30);
        tail.rotation.x = 0.35;
        grp.add(tie, tail);
      } else if (style === 'buns') {
        [-0.18, 0.18].forEach(bx => {
          const bun = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), hMat);
          bun.position.set(bx, 0.23, -0.06);
          grp.add(bun);
        });
      } else if (style === 'curly') {
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2;
          const puff = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), hMat);
          puff.position.set(Math.cos(ang) * 0.17, 0.18 + (i % 2) * 0.06, Math.sin(ang) * 0.17 - 0.02);
          grp.add(puff);
        }
      } else if (style === 'bob') {
        const backBob = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.238, 0.26, 18, 1, false, Math.PI * 0.3, Math.PI * 1.4), hMat);
        backBob.position.set(0, -0.04, -0.02);
        grp.add(backBob);
      }

      return grp;
    }

    function createStudentCharacter(withHelmet = false, isUniform = false, hairCfg = null, bagColor = 0xe11d48, bagAccent = 0xfef08a, helmetCfg = null, skinColor = 0xfcd5b5) {
      const group = new THREE.Group();
      const skinMat = makeMat(skinColor || 0xfcd5b5, 0.62, 0.02);
      // Matches the front artwork boy: warm light-grey hoodie, denim blue jeans, brown/white sneakers!
      const shirtMat = makeMat(isUniform ? 0xd6d3d1 : 0x38bdf8, 0.68, 0.04);
      const hoodAccentMat = makeMat(isUniform ? 0xa8a29e : 0x2563eb, 0.7, 0.04);
      const pantsMat = makeMat(isUniform ? 0x3b6ea5 : 0x475569, 0.78, 0.02);
      const cuffMat = makeMat(isUniform ? 0x2b5380 : 0x334155, 0.76, 0.02);
      const shoeMat = makeMat(0x92400e, 0.5, 0.08);
      const soleMat = makeMat(0xf8fafc, 0.62, 0.02);

      // Smooth sculpted athletic kid Hoodie Torso (sleek proportions so arms hang cleanly outside with zero clipping or shoulder gaps!)
      const torso = new THREE.Mesh(HIGH_POLY_TORSO_GEO, shirtMat);
      torso.position.y = 0.86;
      torso.scale.set(0.95, 1.0, 0.86);
      torso.castShadow = true;
      group.add(torso);

      // Folded fabric hoodie hood resting naturally behind the collar
      const rearHood = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), hoodAccentMat);
      rearHood.scale.set(1.12, 0.54, 0.88);
      rearHood.position.set(0, 1.135, -0.14);
      group.add(rearHood);

      // Hoodie ribbed bottom hem
      const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.236, 0.075, 18), hoodAccentMat);
      hem.scale.set(0.95, 1, 0.86);
      hem.position.y = 0.60;
      group.add(hem);

      // Subtle center hoodie zipper + kangaroo pocket + collar + white drawstrings with metal aglets!
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.52, 0.026), makeGlossyMat(0x78716c, 0.35, 0.35));
      tie.position.set(0, 0.87, 0.21);
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.048), hoodAccentMat);
      pocket.position.set(0, 0.73, 0.20);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.052, 10, 18), hoodAccentMat);
      collar.rotation.x = Math.PI / 2 + 0.18;
      collar.position.set(0, 1.14, -0.02);
      group.add(tie, pocket, collar);

      [-0.055, 0.055].forEach(dx => {
        const stringMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.18, 8), soleMat);
        stringMesh.position.set(dx, 1.03, 0.222);
        const aglet = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.026, 8), makeGlossyMat(0xe2e8f0, 0.2, 0.7));
        aglet.position.set(dx, 0.935, 0.222);
        group.add(stringMesh, aglet);
      });

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.088, 0.13, 12), skinMat);
      neck.position.y = 1.19;
      group.add(neck);

      // Option 1 Expressive Stylized Egg-Shaped Head with big bright blue eyes & warm smile
      const headGrp = new THREE.Group();
      headGrp.position.y = 1.42;
      const head = new THREE.Mesh(EGG_HEAD_GEO, skinMat);
      head.castShadow = true;
      headGrp.add(head);

      [-0.205, 0.205].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), skinMat);
        ear.scale.set(0.68, 1.12, 0.85);
        ear.position.set(ex, -0.01, -0.005);
        headGrp.add(ear);
      });

      const eyeW = makeMat(0xffffff, 0.16);
      const irisM = makeGlossyMat(0x5a351a, 0.16, 0.12);
      const pupilM = makeMat(0x0f172a, 0.1);
      const browM = makeStylizedMat(hairCfg ? hairCfg.color : 0x5a351a, 0.6);
      const cheekM = makeMat(0xfb7185, 0.78);
      [-1, 1].forEach(side => {
        const ex = side * 0.072;
        // Eyes sit FLUSH on the curved egg face surface (no bug-eye protrusion!)
        const eyeGrp = new THREE.Group();
        eyeGrp.position.set(ex, 0.008, 0.186);
        eyeGrp.rotation.y = side * 0.34;

        const ew = new THREE.Mesh(new THREE.SphereGeometry(0.040, 16, 14), eyeW);
        ew.scale.set(0.98, 1.12, 0.24);
        const iris = new THREE.Mesh(new THREE.SphereGeometry(0.027, 16, 12), irisM);
        iris.scale.set(1.0, 1.08, 0.22);
        iris.position.set(0, 0, 0.007);
        const ep = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 10), pupilM);
        ep.scale.set(1.0, 1.05, 0.22);
        ep.position.set(0, 0, 0.012);
        const glint = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), eyeW);
        glint.scale.set(1, 1, 0.3);
        glint.position.set(0.009, 0.012, 0.016);
        eyeGrp.add(ew, iris, ep, glint);

        const brow = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.016, 0.014), browM);
        brow.rotation.set(0, side * 0.32, side * -0.1);
        brow.position.set(ex, 0.075, 0.188);

        const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), cheekM);
        cheek.scale.set(1.15, 0.62, 0.22);
        cheek.rotation.y = side * 0.45;
        cheek.position.set(side * 0.11, -0.042, 0.168);

        headGrp.add(eyeGrp, brow, cheek);
      });
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), makeMat(0xf5b792, 0.65));
      nose.scale.set(0.95, 0.85, 0.9);
      nose.position.set(0, -0.022, 0.205);
      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.044, 0.01, 10, 16, Math.PI),
        makeMat(0x9f1239, 0.45)
      );
      smile.rotation.z = Math.PI;
      smile.position.set(0, -0.062, 0.194);
      headGrp.add(nose, smile);

      const hSpec = hairCfg || getEquippedHair();
      const hairMesh = buildSculptedHair(hSpec.style, hSpec.color, withHelmet);
      headGrp.add(hairMesh);

      if (withHelmet) {
        const helm = helmetCfg || getEquippedHelmet();
        // Sleek sculpted aerodynamic kids' bike helmet with flush curved racing stripe, contoured vents, rear safety LED & retention dial!
        const helmGrp = new THREE.Group();
        helmGrp.position.set(0, 0.048, -0.012);
        helmGrp.rotation.x = -0.08;

        const helmMat = makeGlossyMat(helm.color, 0.20, 0.22);
        const stripeMat = makeGlossyMat(helm.stripe, 0.18, 0.28);
        const trimMat = makeMat(0x1e293b, 0.55, 0.12);
        const ventMat = makeMat(0x0f172a, 0.80, 0.05);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0xff2d55 });

        // Main smooth rounded aero shell (elongated slightly at the rear for a modern bike-helmet silhouette)
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.268, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), helmMat);
        dome.scale.set(0.96, 0.88, 1.12);
        dome.castShadow = true;

        // Sculpted rear aero tail ridge hugging the back of the shell
        const rearTail = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), helmMat);
        rearTail.scale.set(1.08, 0.62, 0.95);
        rearTail.position.set(0, 0.035, -0.155);
        rearTail.rotation.x = -0.58;

        // Matte lower EPS foam rim hugging the helmet base
        const rimBand = new THREE.Mesh(new THREE.TorusGeometry(0.258, 0.022, 10, 24), trimMat);
        rimBand.rotation.x = Math.PI / 2;
        rimBand.scale.set(0.96, 1.11, 1.0);
        rimBand.position.y = 0.008;

        // Sleek curved front peak/visor
        const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.282, 0.028, 18, 1, false, -0.52, 1.04), trimMat);
        visor.position.set(0, 0.036, 0.052);
        visor.rotation.x = 0.16;

        // Flush curved racing stripe arcing smoothly along the dome crest (no boxy corners!)
        const stripeArc = new THREE.Mesh(new THREE.TorusGeometry(0.246, 0.024, 8, 20, Math.PI * 0.78), stripeMat);
        stripeArc.rotation.y = Math.PI / 2;
        stripeArc.rotation.z = Math.PI * 0.11;
        stripeArc.scale.set(1.12, 0.94, 0.85);
        stripeArc.position.set(0, 0.012, 0);

        // Smooth recessed aero vent slots hugging the shell contour (4 clean rear/top teardrop vents)
        [-0.095, 0.095].forEach(vx => {
          const ventTop = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.11, 8), ventMat);
          ventTop.rotation.x = Math.PI / 2 + 0.35;
          ventTop.rotation.z = vx > 0 ? -0.22 : 0.22;
          ventTop.position.set(vx, 0.205, 0.08);
          const ventRear = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.115, 8), ventMat);
          ventRear.rotation.x = Math.PI / 2 - 0.55;
          ventRear.rotation.z = vx > 0 ? 0.18 : -0.18;
          ventRear.position.set(vx * 1.12, 0.145, -0.175);
          helmGrp.add(ventTop, ventRear);
        });

        // Rear fit-retention dial & bright little red safety LED on the back of the helmet!
        const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.022, 10), trimMat);
        dial.rotation.x = Math.PI / 2;
        dial.position.set(0, -0.015, -0.265);
        const rearLed = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.026, 0.018), ledMat);
        rearLed.position.set(0, 0.055, -0.292);
        rearLed.rotation.x = -0.22;

        // Neat Y-shaped chin straps hugging the cheeks
        [-0.19, 0.19].forEach(sx => {
          const strap = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.20, 0.024), trimMat);
          strap.position.set(sx, -0.092, 0.042);
          strap.rotation.z = sx > 0 ? -0.22 : 0.22;
          helmGrp.add(strap);
        });
        helmGrp.add(dome, rearTail, rimBand, visor, stripeArc, dial, rearLed);
        headGrp.add(helmGrp);
        attachTintedHelmetGlb(helmGrp, helm.color, helm.stripe);
      }
      group.add(headGrp);

      // Seamless hoodie sleeves in a natural relaxed A-pose: tucked cleanly at the shoulder edge, hanging clearly outside the torso!
      function makeArm(side) {
        const piv = new THREE.Group();
        piv.position.set(side * 0.242, 1.045, 0);
        piv.rotation.z = side * 0.14;
        const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 12), shirtMat);
        shoulder.scale.set(0.96, 1.1, 0.96);
        shoulder.castShadow = true;
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.060, 0.28, 16), shirtMat);
        upper.position.y = -0.14;
        upper.castShadow = true;

        const forearmPiv = new THREE.Group();
        forearmPiv.position.set(0, -0.27, 0);
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.059, 14, 10), shirtMat);
        const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.050, 0.22, 16), shirtMat);
        lower.position.y = -0.11;
        lower.castShadow = true;
        const wristCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.054, 0.052, 14), hoodAccentMat);
        wristCuff.position.y = -0.225;

        const handGrp = new THREE.Group();
        handGrp.position.set(0, -0.275, 0);
        const palm = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), skinMat);
        palm.scale.set(0.95, 1.08, 0.88);
        const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), skinMat);
        thumb.position.set(-side * 0.044, 0.01, 0.032);
        handGrp.add(palm, thumb);

        forearmPiv.add(elbow, lower, wristCuff, handGrp);
        piv.add(shoulder, upper, forearmPiv);
        piv.forearmPiv = forearmPiv;
        piv.handGrp = handGrp;
        return piv;
      }
      const armL = makeArm(-1);
      const armR = makeArm(1);
      group.add(armL, armR);

      // Smooth cuffed jeans & sculpted rounded-toe sneakers with articulated knee pivot for natural cycling pedaling!
      function makeLeg(side) {
        const piv = new THREE.Group();
        piv.position.set(side * 0.112, 0.58, 0);
        const hip = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12), pantsMat);
        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.075, 0.22, 14), pantsMat);
        thigh.position.y = -0.11;
        thigh.castShadow = true;

        const kneePiv = new THREE.Group();
        kneePiv.position.set(0, -0.215, 0);
        const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), pantsMat);
        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.068, 0.21, 14), pantsMat);
        shin.position.y = -0.105;
        shin.castShadow = true;
        const jeanCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.065, 14), cuffMat);
        jeanCuff.position.y = -0.21;

        // Sculpted sneaker with rounded toe-cap, white rubber sole & lace tongue
        const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.142, 0.088, 0.21), shoeMat);
        shoeUpper.position.set(0, -0.27, 0.025);
        const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), soleMat);
        toeCap.scale.set(1.0, 0.62, 1.05);
        toeCap.position.set(0, -0.28, 0.125);
        const laceBar = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.024, 0.095), soleMat);
        laceBar.position.set(0, -0.223, 0.065);
        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.156, 0.036, 0.265), soleMat);
        sole.position.set(0, -0.32, 0.045);

        kneePiv.add(kneeJoint, shin, jeanCuff, shoeUpper, toeCap, laceBar, sole);
        piv.add(hip, thigh, kneePiv);
        piv.kneePiv = kneePiv;
        return piv;
      }
      const legL = makeLeg(-1);
      const legR = makeLeg(1);
      group.add(legL, legR);

      // Detailed rounded school backpack with leather base, zipper pocket, water bottle, notebooks & shoulder straps!
      const backpack = new THREE.Group();
      const bagMat = makeMat(bagColor, 0.62, 0.05);
      const bagAccMat = makeMat(bagAccent, 0.58, 0.06);
      const bagMain = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.40, 0.20), bagMat);
      bagMain.position.set(0, 0.89, -0.245);
      bagMain.castShadow = true;
      const bagTop = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.20, 14), bagMat);
      bagTop.rotation.x = Math.PI / 2;
      bagTop.position.set(0, 1.07, -0.245);
      const bagBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.095, 0.21), makeMat(0x78350f, 0.75, 0.04));
      bagBase.position.set(0, 0.725, -0.245);
      const carryLoop = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.013, 8, 12, Math.PI), bagAccMat);
      carryLoop.position.set(0, 1.23, -0.245);
      const frontPouch = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.18, 0.075), bagAccMat);
      frontPouch.position.set(0, 0.82, -0.36);
      const zipTrack = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.018, 0.018), makeGlossyMat(0xe2e8f0, 0.2, 0.75));
      zipTrack.position.set(0, 0.895, -0.40);
      const sideBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.17, 10), makeGlossyMat(0x38bdf8, 0.18, 0.3));
      sideBottle.position.set(0.20, 0.89, -0.245);
      const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.036, 10), makeGlossyMat(0xfacc15, 0.25, 0.3));
      bottleCap.position.set(0.20, 0.99, -0.245);
      // Red & green school notebooks poking out the top of the backpack (matching the front artwork!)
      const redBook = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.048), makeMat(0xe11d48, 0.6));
      redBook.position.set(-0.075, 1.19, -0.22);
      redBook.rotation.z = 0.18;
      const greenBook = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.045), makeMat(0x22c55e, 0.6));
      greenBook.position.set(0.065, 1.18, -0.24);
      greenBook.rotation.z = -0.14;
      backpack.add(bagBase, carryLoop, frontPouch, zipTrack, sideBottle, bottleCap, redBook, greenBook);
      const bagPocket = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.17, 0.07), bagAccMat);
      bagPocket.position.set(0, 0.80, -0.355);
      [-0.15, 0.15].forEach(sx => {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.38, 0.24), bagMat);
        strap.position.set(sx, 0.96, -0.04);
        backpack.add(strap);
      });
      backpack.add(bagMain, bagTop, bagPocket);
      backpack.visible = isUniform;
      group.add(backpack);

      return {
        group,
        torso,
        collar,
        tie,
        shirtMat,
        hoodAccentMat,
        pantsMat,
        cuffMat,
        backpack,
        armL,
        armR,
        legL,
        legR,
        headGrp
      };
    }

    // Exact 2-bone IK pose so the rider's hands physically grip the bicycle handlebars!
    function poseRiderOnBike(rider, bikeSpec) {
      const isMTB = !!bikeSpec.isMountain;
      const riderY = isMTB ? 0.30 : 0.28;
      const riderZ = 0.24;
      rider.group.position.set(0, riderY, riderZ);
      rider.group.rotation.y = Math.PI;
      rider.torso.rotation.x = 0.10;
      rider.headGrp.position.z = 0.03;
      if (rider.legL) rider.legL.scale.set(1, 1.28, 1);
      if (rider.legR) rider.legR.scale.set(1, 1.28, 1);

      // Exact handlebar grip targets aligned to road-bike.glb handlebars
      const gripY = isMTB ? 1.09 : 1.05;
      const gripZ = -0.17;
      const gripHalfW = isMTB ? 0.36 : 0.34;

      const upperLen = 0.27;
      const lowerLen = 0.265;
      const reachTargetY = gripY - riderY;
      const reachTargetZ = riderZ - gripZ; // positive +Z in rider local space

      [
        { arm: rider.armL, side: -1 },
        { arm: rider.armR, side: 1 }
      ].forEach(({ arm, side }) => {
        // Keep shoulder aligned smoothly with the torso edge when biking (reset relaxed A-pose z-tilt for handlebar IK)
        arm.position.set(side * 0.232, 1.045, 0.025);
        arm.rotation.z = 0;
        const dx = side * gripHalfW - arm.position.x;
        const dy = reachTargetY - arm.position.y;
        const dz = reachTargetZ - arm.position.z;
        const dist = Math.hypot(dx, dy, dz);
        const maxArm = upperLen + lowerLen;

        // If grip is slightly farther than arm length, gently stretch forearm to lock hand right onto grip
        const scaleReach = dist > maxArm * 0.96 ? (dist / (maxArm * 0.96)) : 1.0;
        const L1 = upperLen * scaleReach;
        const L2 = lowerLen * scaleReach;
        if (scaleReach > 1.0) {
          arm.scale.set(1, scaleReach, 1);
        }

        const clampedD = Math.min(L1 + L2 - 0.005, Math.max(0.1, dist));
        // Pitch angle to target in YZ plane (measured from -Y downward toward +Z forward)
        const pitchToTarget = Math.atan2(dz, -dy);
        const cosA = Math.max(-1, Math.min(1, (L1 * L1 + clampedD * clampedD - L2 * L2) / (2 * L1 * clampedD)));
        const cosB = Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - clampedD * clampedD) / (2 * L1 * L2)));
        const angleA = Math.acos(cosA);
        const elbowBend = Math.PI - Math.acos(cosB);

        // Rotate upper arm forward (-X rotation swings -Y toward +Z) and outward to grip width
        arm.rotation.order = 'YXZ';
        arm.rotation.x = -(pitchToTarget - angleA * 0.65);
        arm.rotation.z = side * Math.atan2(Math.abs(dx), Math.hypot(dy, dz));
        if (arm.forearmPiv) {
          arm.forearmPiv.rotation.x = -elbowBend * 0.95;
        }
      });
    }

    // Locks both sneakers & knees onto the spinning crank pedals via 2-bone analytical leg IK!
    function animateBikePedalingIK(rider, bike, ph, airborneHeight = 0, dt = 0.016) {
      if (!rider || !bike) return;
      if (bike.crankGroup) {
        bike.crankGroup.rotation.x = -ph;
        if (bike.pedals) {
          for (let i = 0; i < bike.pedals.length; i++) {
            bike.pedals[i].rotation.x = ph;
          }
        }
      }
      if (airborneHeight > 0.18) {
        const kLerp = Math.min(1, dt * 10);
        rider.legL.rotation.x += (-0.78 - rider.legL.rotation.x) * kLerp;
        rider.legR.rotation.x += (-0.58 - rider.legR.rotation.x) * kLerp;
        if (rider.legL.kneePiv) rider.legL.kneePiv.rotation.x += (1.15 - rider.legL.kneePiv.rotation.x) * kLerp;
        if (rider.legR.kneePiv) rider.legR.kneePiv.rotation.x += (0.95 - rider.legR.kneePiv.rotation.x) * kLerp;
        return;
      }
      const bbY = bike.crankGroup ? bike.crankGroup.position.y : 0.32;
      const bbZ = bike.crankGroup ? bike.crankGroup.position.z : 0.06;
      const crankR = bike.crankR || 0.115;
      const hipY = rider.group.position.y + 0.58;
      const hipZ = rider.group.position.z;

      // rider.group is rotated Math.PI around Y: legR (+X local) sits on rig -X (pedals[0]); legL (-X local) sits on rig +X (pedals[1])
      const solveLeg = (leg, pY, pZ) => {
        if (!leg) return;
        const scY = (leg.scale && leg.scale.y) || 1.28;
        const L1 = 0.215 * scY;
        const L2 = 0.31 * scY;
        const dy = (pY + 0.024) - hipY;
        const dz = hipZ - pZ; // positive forward in rider local space
        const d = Math.max(0.14, Math.min(L1 + L2 - 0.008, Math.hypot(dy, dz)));
        const alpha = Math.atan2(dz, -dy);
        const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
        const cosB = Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)));
        leg.rotation.x = -(alpha + Math.acos(cosA));
        if (leg.kneePiv) leg.kneePiv.rotation.x = Math.PI - Math.acos(cosB);
      };
      solveLeg(rider.legR, bbY - crankR * Math.cos(ph), bbZ + crankR * Math.sin(ph));
      solveLeg(rider.legL, bbY + crankR * Math.cos(ph), bbZ - crankR * Math.sin(ph));
    }

    function createHiker3D(seed = 0) {
      const jacketCols = [0xea580c, 0x0284c7, 0xdc2626, 0x7c3aed, 0x059669];
      const hairOpts = [
        { style: 'short', color: 0x451a03 },
        { style: 'ponytail', color: 0x9a3412 },
        { style: 'bob', color: 0x1e293b },
        { style: 'curly', color: 0x78350f }
      ];
      const h = createStudentCharacter(false, true, hairOpts[seed % hairOpts.length], 0xf59e0b, 0x1e293b);
      h.group.scale.setScalar(1.08);
      h.shirtMat.color.setHex(jacketCols[seed % jacketCols.length]);
      h.pantsMat.color.setHex(0x44403c);
      h.backpack.scale.set(1.25, 1.35, 1.35);
      h.backpack.position.set(0, 0.06, -0.05);

      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.05, 14), makeMat(0xd6d3d1, 0.8));
      hat.position.y = 0.2;
      const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.14, 14), makeMat(0xa8a29e, 0.8));
      hatTop.position.y = 0.28;
      h.headGrp.add(hat, hatTop);

      const poleMat = makeGlossyMat(0x94a3b8, 0.3, 0.65);
      [h.armL, h.armR].forEach(arm => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 1.15, 6), poleMat);
        pole.position.set(0, -0.45, 0.14);
        pole.rotation.x = 0.28;
        arm.add(pole);
      });

      h.group.traverse(o => { o.frustumCulled = false; });
      return h;
    }

    function createCutePuppy3D() {
      const grp = new THREE.Group();
      // Tan-and-white beagle/terrier puppy matching the front artwork (warm tan fur, cream-white belly/snout, dark-brown floppy ears, red collar!)
      const furMain = makeStylizedMat(0xc88a4b, 0.78, 0.02);
      const furLight = makeStylizedMat(0xfffbeb, 0.8, 0.02);
      const earMat = makeStylizedMat(0x9a5b25, 0.8, 0.02);
      const noseMat = makeMat(0x0f172a, 0.25, 0.15);

      const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), furMain);
      body.scale.set(0.84, 0.82, 1.38);
      body.position.set(0, 0.28, 0);
      body.castShadow = true;

      const belly = new THREE.Mesh(new THREE.IcosahedronGeometry(0.165, 1), furLight);
      belly.scale.set(0.75, 0.68, 1.15);
      belly.position.set(0, 0.23, 0.04);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.028, 7, 10), makeStylizedMat(0xdc2626, 0.48));
      collar.rotation.x = Math.PI / 2 - 0.3;
      collar.position.set(0, 0.38, 0.22);
      const goldTag = new THREE.Mesh(new THREE.OctahedronGeometry(0.036, 0), makeGlossyMat(0xfacc15, 0.2, 0.75));
      goldTag.position.set(0, 0.31, 0.34);

      const head = new THREE.Group();
      head.position.set(0, 0.47, 0.29);
      const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.185, 1), furMain);
      skull.castShadow = true;
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.105, 0.14), furLight);
      snout.position.set(0, -0.045, 0.165);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.044, 0.045), noseMat);
      nose.position.set(0, -0.012, 0.235);
      const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.056, 0.02), makeStylizedMat(0xf472b6, 0.45));
      tongue.position.set(0, -0.095, 0.205);
      head.add(skull, snout, nose, tongue);

      [-0.078, 0.078].forEach(ex => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), noseMat);
        eye.position.set(ex, 0.042, 0.155);
        const glint = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), makeMat(0xffffff, 0.1));
        glint.position.set(ex + 0.009, 0.052, 0.176);
        // Option 1 faceted triangular floppy ears
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.20, 4), earMat);
        ear.position.set(ex * 2.35, -0.01, -0.01);
        ear.rotation.z = ex > 0 ? 2.75 : -2.75;
        ear.rotation.y = ex > 0 ? 0.35 : -0.35;
        head.add(eye, glint, ear);
      });

      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.35, -0.26);
      const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.24, 5), furMain);
      tailMesh.position.set(0, 0.1, -0.06);
      tailMesh.rotation.x = -0.65;
      tailPivot.add(tailMesh);

      const legs = [];
      [[-0.1, 0.15], [0.1, 0.15], [-0.1, -0.15], [0.1, -0.15]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.04, 0.22, 6), furMain);
        leg.position.set(lx, 0.11, lz);
        leg.castShadow = true;
        grp.add(leg);
        legs.push(leg);
      });

      grp.add(body, belly, collar, goldTag, head, tailPivot);
      grp.traverse(obj => { obj.frustumCulled = false; });

      return { group: grp, head, tailPivot, legs };
    }

    // Cute golden puppy peeking out of the player's backpack (with full animated body & paws when floating out, Christmas hat on snow, Safari hat on jungle!)
    function createBackpackPuppy3D(isSnow = false, isJungle = false) {
      const grp = new THREE.Group();
      const furMain = makeStylizedMat(0xc88a4b, 0.78, 0.02);
      const furLight = makeStylizedMat(0xfffbeb, 0.8, 0.02);
      const earMat = makeStylizedMat(0x9a5b25, 0.8, 0.02);
      const noseMat = makeMat(0x0f172a, 0.25, 0.15);

      const head = new THREE.Group();
      const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.165, 1), furMain);
      skull.castShadow = true;
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.095, 0.13), furLight);
      snout.position.set(0, -0.04, 0.145);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.04, 0.042), noseMat);
      nose.position.set(0, -0.008, 0.21);
      // Cute pink tongue sticking out & wagging!
      const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.095, 0.024), makeStylizedMat(0xf472b6, 0.42));
      tongue.position.set(0, -0.105, 0.195);
      tongue.rotation.x = 0.24;
      head.add(skull, snout, nose, tongue);

      // Adorable little red-and-white Christmas wooly bobble hat on snow levels!
      if (isSnow) {
        const hatGrp = new THREE.Group();
        const whiteWool = makeStylizedMat(0xffffff, 0.92, 0.02);
        const redWool = makeStylizedMat(0xdc2626, 0.88, 0.02);
        const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.04, 8, 16), whiteWool);
        cuff.rotation.x = Math.PI / 2;
        cuff.position.y = 0.125;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.27, 10), redWool);
        cone.position.set(0, 0.255, -0.025);
        cone.rotation.x = -0.22;
        const pom = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), whiteWool);
        pom.position.set(0, 0.385, -0.06);
        hatGrp.add(cuff, cone, pom);
        head.add(hatGrp);
      } else if (isJungle) {
        // Tiny safari explorer hat on the Jungle level!
        const safariGrp = new THREE.Group();
        const tanHat = makeStylizedMat(0xd6b07c, 0.85, 0.02);
        const oliveBand = makeStylizedMat(0x4d7c0f, 0.8, 0.02);
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.026, 14), tanHat);
        brim.position.y = 0.135;
        const crown = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), tanHat);
        crown.position.y = 0.135;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.142, 0.036, 12), oliveBand);
        band.position.y = 0.155;
        safariGrp.add(brim, crown, band);
        safariGrp.rotation.x = -0.08;
        head.add(safariGrp);
      }

      const ears = [];
      [-0.072, 0.072].forEach(ex => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), noseMat);
        eye.position.set(ex, 0.042, 0.138);
        const glint = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), makeMat(0xffffff, 0.1));
        glint.position.set(ex + 0.008, 0.052, 0.159);
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.19, 4), earMat);
        ear.position.set(ex * 2.25, -0.005, -0.01);
        ear.rotation.z = ex > 0 ? 2.75 : -2.75;
        ear.rotation.y = ex > 0 ? 0.35 : -0.35;
        head.add(eye, glint, ear);
        ears.push(ear);
      });

      // Little resting paws when tucked inside the backpack
      const staticPaws = new THREE.Group();
      [-0.105, 0.105].forEach(px => {
        const paw = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 6), furMain);
        paw.scale.set(0.95, 0.72, 1.25);
        paw.position.set(px, -0.12, 0.11);
        staticPaws.add(paw);
      });

      // Full golden puppy body, collar, wagging tail & 4 animated paddling paws (shown when floating out!)
      const fullBody = new THREE.Group();
      const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), furMain);
      torso.scale.set(0.84, 0.85, 1.32);
      torso.position.set(0, -0.19, -0.12);
      const belly = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 1), furLight);
      belly.scale.set(0.76, 0.7, 1.1);
      belly.position.set(0, -0.23, -0.08);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.024, 7, 10), makeStylizedMat(0xdc2626, 0.48));
      collar.rotation.x = Math.PI / 2 - 0.25;
      collar.position.set(0, -0.11, 0.02);
      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, -0.14, -0.33);
      const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.22, 5), furMain);
      tailMesh.position.set(0, 0.09, -0.05);
      tailMesh.rotation.x = -0.65;
      tailPivot.add(tailMesh);

      const legs = [];
      [[-0.095, 0.02], [0.095, 0.02], [-0.095, -0.24], [0.095, -0.24]].forEach(([lx, lz]) => {
        const legPivot = new THREE.Group();
        legPivot.position.set(lx, -0.26, lz);
        const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.2, 6), furMain);
        legMesh.position.y = -0.09;
        const pawTip = new THREE.Mesh(new THREE.SphereGeometry(0.042, 7, 6), furLight);
        pawTip.position.set(0, -0.19, 0.03);
        legPivot.add(legMesh, pawTip);
        fullBody.add(legPivot);
        legs.push(legPivot);
      });
      fullBody.add(torso, belly, collar, tailPivot);
      fullBody.visible = false;

      grp.add(head, staticPaws, fullBody);
      // Position inside top of backpack, rotated PI so puppy looks straight back at the screen (+Z world)!
      grp.position.set(0, 1.24, -0.25);
      grp.rotation.y = Math.PI;
      return { group: grp, head, tongue, ears, staticPaws, fullBody, legs, tailPivot };
    }

    function createBicycle3D(bikeSpec) {
      const grp = new THREE.Group();
      const frameMat = makeGlossyMat(bikeSpec.color, 0.26, 0.45);
      const accentMat = makeGlossyMat(bikeSpec.accent, 0.28, 0.35);
      const tireMat = makeMat(0x0f172a, 0.88, 0.05);
      const rimMat = makeGlossyMat(0xe2e8f0, 0.25, 0.7);

      const isMTB = !!bikeSpec.isMountain;
      const procParts = [];
      const addProc = (...objs) => {
        objs.forEach(o => {
          grp.add(o);
          procParts.push(o);
        });
      };

      function makeWheel(zPos) {
        const wg = new THREE.Group();
        wg.position.set(0, isMTB ? 0.39 : 0.36, zPos);
        const tireR = isMTB ? 0.36 : 0.34;
        const tireTube = isMTB ? 0.088 : 0.058;
        const tire = new THREE.Mesh(new THREE.TorusGeometry(tireR, tireTube, 12, 24), tireMat);
        tire.rotation.y = Math.PI / 2;
        tire.castShadow = true;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(tireR - 0.056, 0.025, 8, 22), isMTB ? accentMat : rimMat);
        rim.rotation.y = Math.PI / 2;
        // Machined hub, axle bolt, 12 fine metallic spokes & orange clip-on spoke reflector!
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 12), rimMat);
        hub.rotation.z = Math.PI / 2;
        const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.15, 8), tireMat);
        axle.rotation.z = Math.PI / 2;
        wg.add(tire, rim, hub, axle);
        procParts.push(tire, rim, hub, axle);

        const spokeGeo = new THREE.CylinderGeometry(0.006, 0.006, tireR * 1.66, 6);
        for (let sk = 0; sk < 6; sk++) {
          const spk = new THREE.Mesh(spokeGeo, rimMat);
          spk.rotation.x = (sk / 6) * Math.PI;
          wg.add(spk);
          procParts.push(spk);
        }
        const reflector = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.075, 0.034), makeGlossyMat(0xf97316, 0.2, 0.35));
        reflector.position.set(0, tireR * 0.52, 0);
        wg.add(reflector);
        procParts.push(reflector);

        if (isMTB) {
          const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 12), rimMat);
          rotor.rotation.z = Math.PI / 2;
          rotor.position.x = 0.06;
          wg.add(rotor);
          procParts.push(rotor);
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const knob = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.05), tireMat);
            knob.position.set(0, Math.sin(a) * (tireR + tireTube * 0.9), Math.cos(a) * (tireR + tireTube * 0.9));
            knob.rotation.x = -a;
            wg.add(knob);
            procParts.push(knob);
          }
        }
        return wg;
      }

      const frontWheel = makeWheel(isMTB ? -0.68 : -0.62);
      const backWheel = makeWheel(isMTB ? 0.66 : 0.62);
      grp.add(frontWheel, backWheel);

      if (isMTB) {
        const topTube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.044, 1.02, 8), frameMat);
        topTube.rotation.x = Math.PI / 2 + 0.22;
        topTube.position.set(0, 0.78, -0.06);
        const downTube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.96, 8), frameMat);
        downTube.rotation.x = 0.78;
        downTube.position.set(0, 0.6, -0.22);
        const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.72, 8), frameMat);
        seatPost.rotation.x = -0.24;
        seatPost.position.set(0, 0.68, 0.34);
        const rearSwing = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 8), frameMat);
        rearSwing.rotation.x = Math.PI / 2 - 0.15;
        rearSwing.position.set(0, 0.44, 0.34);
        const shock = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.34, 8), makeGlossyMat(0xfacc15, 0.25, 0.5));
        shock.rotation.x = 1.1;
        shock.position.set(0, 0.64, 0.16);
        [-0.085, 0.085].forEach(fx => {
          const lowerFork = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.56, 8), tireMat);
          lowerFork.rotation.x = -0.32;
          lowerFork.position.set(fx, 0.62, -0.58);
          const upperFork = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.38, 8), accentMat);
          upperFork.rotation.x = -0.32;
          upperFork.position.set(fx, 0.9, -0.49);
          addProc(lowerFork, upperFork);
        });
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.88, 8), tireMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(0, 1.04, -0.45);
        [-0.38, 0.38].forEach(gx => {
          const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.16, 8), accentMat);
          grip.rotation.z = Math.PI / 2;
          grip.position.set(gx, 1.04, -0.45);
          addProc(grip);
        });
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.32), tireMat);
        seat.position.set(0, 0.98, 0.42);
        const mudguard = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.48), tireMat);
        mudguard.position.set(0, 0.84, 0.72);
        mudguard.rotation.x = -0.36;
        addProc(topTube, downTube, seatPost, rearSwing, shock, bar, seat, mudguard);
      } else {
        const topTube = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.05, 10), frameMat);
        topTube.rotation.x = Math.PI / 2;
        topTube.position.set(0, 0.76, -0.02);
        const downTube = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.88, 10), frameMat);
        downTube.rotation.x = 0.72;
        downTube.position.set(0, 0.56, -0.2);
        const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.65, 10), frameMat);
        seatPost.rotation.x = -0.22;
        seatPost.position.set(0, 0.64, 0.34);
        const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.66, 10), accentMat);
        fork.rotation.x = -0.22;
        fork.position.set(0, 0.64, -0.54);

        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.64, 10), rimMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(0, 0.96, -0.46);
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.28), makeMat(0x1e293b, 0.65));
        seat.position.set(0, 0.94, 0.42);
        const basket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), makeMat(0xb45309, 0.8));
        basket.position.set(0, 0.84, -0.62);

        // Detailed drivetrain, dual rear stays, rubber grips, brake levers, shiny silver bell, headlamp, rear reflector & fenders!
        [-0.065, 0.065].forEach(sx => {
          const chainStay = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.56, 8), frameMat);
          chainStay.rotation.x = Math.PI / 2;
          chainStay.position.set(sx, 0.36, 0.36);
          const seatStay = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.54, 8), frameMat);
          seatStay.rotation.x = 0.72;
          seatStay.position.set(sx, 0.58, 0.48);
          const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 10), tireMat);
          grip.rotation.z = Math.PI / 2;
          grip.position.set(sx * 4.5, 0.96, -0.46);
          const brakeLev = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.04), rimMat);
          brakeLev.position.set(sx * 3.4, 0.92, -0.51);
          addProc(chainStay, seatStay, grip, brakeLev);
        });
        const chainRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 14), rimMat);
        chainRing.rotation.z = Math.PI / 2;
        chainRing.position.set(0.07, 0.37, 0.10);
        const chainBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.042, 0.54), tireMat);
        chainBar.position.set(0.075, 0.36, 0.36);
        const bell = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), rimMat);
        bell.position.set(0.14, 1.00, -0.46);
        const headlamp = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.08, 10), makeGlossyMat(0xfef08a, 0.15, 0.45));
        headlamp.rotation.x = Math.PI / 2;
        headlamp.position.set(0, 0.88, -0.52);
        const tailRef = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.048, 0.032), new THREE.MeshBasicMaterial({ color: 0xff2d55 }));
        tailRef.position.set(0, 0.88, 0.56);
        const rearFender = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.026, 8, 16, Math.PI * 0.66), frameMat);
        rearFender.rotation.y = Math.PI / 2;
        rearFender.rotation.x = Math.PI * 0.33;
        rearFender.position.set(0, 0.36, 0.62);

        addProc(topTube, downTube, seatPost, fork, bar, seat, basket, chainRing, chainBar, bell, headlamp, tailRef, rearFender);
      }
      // Animated spinning crankset + counter-rotating level pedals for BOTH street & mountain bikes (kept visible on road-bike.glb!)
      const crankR = 0.115;
      const crankGroup = new THREE.Group();
      crankGroup.position.set(0, isMTB ? 0.335 : 0.32, 0.06);
      const crankAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.28, 8), rimMat);
      crankAxle.rotation.z = Math.PI / 2;
      crankGroup.add(crankAxle);
      const pedals = [];
      [-0.155, 0.155].forEach((px, pi) => {
        const dirY = pi === 0 ? -1 : 1;
        const crankArm = new THREE.Mesh(new THREE.BoxGeometry(0.026, crankR + 0.02, 0.034), rimMat);
        crankArm.position.set(px * 0.84, dirY * (crankR * 0.5), 0);
        const pedalPiv = new THREE.Group();
        pedalPiv.position.set(px, dirY * crankR, 0);
        const pedalPad = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.028, 0.115), tireMat);
        const pedalRefl = new THREE.Mesh(new THREE.BoxGeometry(0.070, 0.018, 0.018), makeGlossyMat(0xf59e0b, 0.2, 0.3));
        pedalRefl.position.set(0, 0, 0.060);
        pedalPiv.add(pedalPad, pedalRefl);
        crankGroup.add(crankArm, pedalPiv);
        pedals.push(pedalPiv);
      });
      grp.add(crankGroup);

      attachBikeGlbProxy(grp, bikeSpec, procParts, frontWheel, backWheel, crankGroup);
      return { group: grp, frontWheel, backWheel, crankGroup, pedals, crankR };
    }

    function createCar3D(seed = 0, isParked = false) {
      const palette = [0xef4444, 0x2563eb, 0x10b981, 0xf59e0b, 0x8b5cf6, 0x06b6d4, 0xec4899];
      const col = isParked ? 0x2563eb : palette[seed % palette.length];
      const isSUV = !isParked && (seed % 3 === 1);
      const grp = new THREE.Group();
      grp.rotation.order = 'YXZ';
      const bodyMat = makeGlossyMat(col, 0.20, 0.34);
      const glassMat = makeGlossyMat(0xbae6fd, 0.08, 0.62);
      const darkMat = makeMat(0x1e293b, 0.78, 0.14);
      const trimMat = makeMat(0x334155, 0.62, 0.22);
      const chromeMat = makeGlossyMat(0xe2e8f0, 0.16, 0.84);
      const plateMat = makeMat(0xfef9c3, 0.45, 0.05);
      const amberMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });

      // Sculpted lower body + sleek tapered hood & rear deck + side rocker trim
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.62, 4.16), bodyMat);
      lower.position.y = 0.64;
      lower.castShadow = true;
      lower.receiveShadow = true;
      const hoodCap = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.10, 1.35), bodyMat);
      hoodCap.position.set(0, 0.96, -1.32);
      hoodCap.rotation.x = 0.06;
      const skirtL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 2.2), trimMat);
      skirtL.position.set(-1.04, 0.38, 0);
      const skirtR = skirtL.clone(); skirtR.position.x = 1.04;
      const sideStripeL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 3.65), chromeMat);
      sideStripeL.position.set(-1.04, 0.66, 0);
      const sideStripeR = sideStripeL.clone(); sideStripeR.position.x = 1.04;

      // Sculpted front & rear bumpers + chrome bumper lips + license plates + exhaust pipe
      const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.24, 0.26), darkMat);
      bumperF.position.set(0, 0.41, -2.06);
      const bumperR = bumperF.clone();
      bumperR.position.z = 2.06;
      const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.04), makeMat(0xffffff, 0.4));
      plateF.position.set(0, 0.42, -2.20);
      const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.15, 0.04), plateMat);
      plateR.position.set(0, 0.56, 2.12);
      const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 8), chromeMat);
      exhaust.rotation.x = Math.PI / 2;
      exhaust.position.set(0.58, 0.30, 2.16);

      // Slatted chrome front radiator grille
      const grilleBack = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 0.06), darkMat);
      grilleBack.position.set(0, 0.65, -2.09);
      grp.add(grilleBack);
      [-0.06, 0, 0.06].forEach(gy => {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.028, 0.08), chromeMat);
        slat.position.set(0, 0.65 + gy, -2.11);
        grp.add(slat);
      });

      // Detailed cabin with roof cap, sloped front/rear glass, B-pillar divider, roof rails & antenna!
      const cabLen = isSUV ? 2.65 : 2.12;
      const cabZ = isSUV ? 0.36 : 0.14;
      const cabH = isSUV ? 0.68 : 0.58;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.76, cabH, cabLen), bodyMat);
      cabin.position.set(0, 0.94 + cabH * 0.5, cabZ);
      cabin.castShadow = true;
      const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.08, cabLen - 0.14), bodyMat);
      roofCap.position.set(0, 0.94 + cabH + 0.03, cabZ);
      const winFront = new THREE.Mesh(new THREE.BoxGeometry(1.58, cabH * 0.74, cabLen + 0.05), glassMat);
      winFront.position.set(0, 0.94 + cabH * 0.50, cabZ);
      const winSide = new THREE.Mesh(new THREE.BoxGeometry(1.80, cabH * 0.70, cabLen - 0.36), glassMat);
      winSide.position.set(0, 0.94 + cabH * 0.50, cabZ);
      // Crisp B-pillar divider splitting front & rear side windows + rear trunk spoiler on sedans
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(1.83, cabH * 0.76, 0.12), bodyMat);
      bPillar.position.set(0, 0.94 + cabH * 0.50, cabZ + 0.04);
      const antenna = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), darkMat);
      antenna.position.set(0, 0.94 + cabH + 0.12, cabZ + cabLen * 0.30);
      antenna.rotation.x = -0.35;
      grp.add(bPillar, antenna);

      if (isSUV) {
        // Chrome roof rails + crossbars on SUVs
        [-0.68, 0.68].forEach(rx => {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 2.05), chromeMat);
          rail.position.set(rx, 0.94 + cabH + 0.11, cabZ);
          grp.add(rail);
        });
        [-0.55, 0.55].forEach(rz => {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.04, 0.07), darkMat);
          bar.position.set(0, 0.94 + cabH + 0.12, cabZ + rz);
          grp.add(bar);
        });
      } else {
        // Sleek lip spoiler on rear trunk
        const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.07, 0.22), bodyMat);
        spoiler.position.set(0, 1.01, 1.88);
        grp.add(spoiler);
      }

      // Side mirrors on stalks + chrome door handles
      [-1, 1].forEach(sx => {
        const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.06), darkMat);
        stalk.position.set(sx * 0.98, 1.02, -0.68);
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.14), bodyMat);
        mirror.position.set(sx * 1.08, 1.06, -0.68);
        const handle1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.20), chromeMat);
        handle1.position.set(sx * 1.04, 0.84, -0.18);
        const handle2 = handle1.clone(); handle2.position.z = 0.62;
        grp.add(stalk, mirror, handle1, handle2);
      });

      // Framed headlights + two-tone rear brake/amber turn signals + center brake light
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      const thirdBrake = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.06), tailMat);
      thirdBrake.position.set(0, 0.94 + cabH - 0.06, cabZ + cabLen * 0.5 + 0.02);
      grp.add(thirdBrake);
      [-0.70, 0.70].forEach(lx => {
        const hlRim = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.22, 0.06), chromeMat);
        hlRim.position.set(lx, 0.69, -2.09);
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), headMat);
        hl.position.set(lx, 0.69, -2.11);
        const tlRim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.06), darkMat);
        tlRim.position.set(lx, 0.72, 2.09);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), tailMat);
        tl.position.set(lx - Math.sign(lx) * 0.04, 0.72, 2.11);
        const turn = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.08), amberMat);
        turn.position.set(lx + Math.sign(lx) * 0.16, 0.72, 2.11);
        grp.add(hlRim, hl, tlRim, tl, turn);
      });

      grp.add(lower, hoodCap, skirtL, skirtR, sideStripeL, sideStripeR, bumperF, bumperR, plateF, plateR, exhaust, cabin, roofCap, winFront, winSide);
      // Wheel arches are static — add before merging the static car body by material
      [[-1.02, -1.26], [1.02, -1.26], [-1.02, 1.26], [1.02, 1.26]].forEach(([wx, wz]) => {
        const arch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.88), darkMat);
        arch.position.set(wx * 0.98, 0.74, wz);
        grp.add(arch);
      });
      mergeStaticGroupByMaterial(grp);

      // Chunky rubber tires with spoked alloy hubs (each wheel merged individually so it still spins!)
      const wheels = [];
      [[-1.02, -1.26], [1.02, -1.26], [-1.02, 1.26], [1.02, 1.26]].forEach(([wx, wz]) => {
        const wGrp = new THREE.Group();
        wGrp.position.set(wx, 0.38, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.26, 16), darkMat);
        tire.rotation.z = Math.PI / 2;
        tire.castShadow = true;
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.275, 12), chromeMat);
        rim.rotation.z = Math.PI / 2;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.29, 8), trimMat);
        cap.rotation.z = Math.PI / 2;
        const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.38, 0.055), trimMat);
        const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.055, 0.38), trimMat);
        wGrp.add(tire, rim, cap, spoke1, spoke2);
        mergeStaticGroupByMaterial(wGrp);
        grp.add(wGrp);
        wheels.push(wGrp);
      });

      return { group: grp, wheels, tailMat, halfW: 1.06, halfL: 2.14 };
    }

    function createTruck3D(seed = 0) {
      const isBus = seed % 2 === 0;
      const grp = new THREE.Group();
      grp.rotation.order = 'YXZ';
      const darkMat = makeMat(0x1e293b, 0.78, 0.15);
      const trimMat = makeMat(0x334155, 0.65, 0.2);
      const chromeMat = makeGlossyMat(0xe2e8f0, 0.18, 0.82);
      const glassMat = makeGlossyMat(0xbae6fd, 0.08, 0.6);
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
      const amberMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const plateMat = makeMat(0xfef9c3, 0.45, 0.05);

      if (isBus) {
        const busMat = makeGlossyMat(0xf59e0b, 0.26, 0.24);
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.18, 1.78, 5.12), busMat);
        body.position.set(0, 1.40, 0.15);
        body.castShadow = true;
        const hood = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.94, 1.06), busMat);
        hood.position.set(0, 0.96, -2.56);
        hood.castShadow = true;
        // Classic twin black rub-rails along both sides + front/rear chrome bumpers
        [0.98, 1.24].forEach(ry => {
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.23, 0.10, 5.14), darkMat);
          stripe.position.set(0, ry, 0.15);
          grp.add(stripe);
        });
        const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.26, 0.22), darkMat);
        bumperF.position.set(0, 0.50, -3.10);
        const bumperR = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.26, 0.22), darkMat);
        bumperR.position.set(0, 0.50, 2.74);
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.64, 0.12), glassMat);
        windshield.position.set(0, 1.76, -2.40);
        const sideWins = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.56, 4.32), glassMat);
        sideWins.position.set(0, 1.76, 0.20);
        // Individual dark window pillars along the bus sides!
        for (let wz = -1.6; wz <= 2.1; wz += 0.74) {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.60, 0.10), busMat);
          pillar.position.set(0, 1.76, wz);
          grp.add(pillar);
        }
        // Rear emergency door with glass window, chrome handle & warning flashers!
        const rearDoor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.44, 0.06), busMat);
        rearDoor.position.set(0, 1.38, 2.72);
        const rearDoorOutline = new THREE.Mesh(new THREE.BoxGeometry(0.90, 1.50, 0.04), darkMat);
        rearDoorOutline.position.set(0, 1.38, 2.71);
        const rearWin = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.52, 0.08), glassMat);
        rearWin.position.set(0, 1.78, 2.73);
        const rearHandle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.08), chromeMat);
        rearHandle.position.set(0.24, 1.24, 2.75);
        // Roof cap, roof hatch & glowing top marker/warning lights
        const roof = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.14, 4.92), makeMat(0xfef3c7, 0.55));
        roof.position.set(0, 2.34, 0.15);
        const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.72), chromeMat);
        hatch.position.set(0, 2.44, 0.4);
        [-0.78, 0.78].forEach(lx => {
          const topFlashR = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), tailMat);
          topFlashR.position.set(lx, 2.22, 2.73);
          const topFlashF = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), amberMat);
          topFlashF.position.set(lx, 2.22, -2.42);
          grp.add(topFlashR, topFlashF);
        });
        [-1.16, 1.16].forEach(mx => {
          const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.12), darkMat);
          mirror.position.set(mx, 1.64, -2.35);
          grp.add(mirror);
        });
        grp.add(body, hood, bumperF, bumperR, windshield, sideWins, rearDoorOutline, rearDoor, rearWin, rearHandle, roof, hatch);
      } else {
        const cabCols = [0x0284c7, 0x16a34a, 0xdc2626, 0x7c3aed];
        const cabMat = makeGlossyMat(cabCols[seed % cabCols.length], 0.24, 0.30);
        const boxMat = makeMat(0xf8fafc, 0.62, 0.06);
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.44, 5.12), darkMat);
        chassis.position.set(0, 0.58, 0.1);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(2.04, 1.42, 1.66), cabMat);
        cab.position.set(0, 1.48, -1.72);
        cab.castShadow = true;
        // Aerodynamic roof wind deflector on top of the truck cab!
        const deflector = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.44, 0.85), cabMat);
        deflector.position.set(0, 2.34, -1.36);
        deflector.rotation.x = 0.36;
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.62, 1.70), glassMat);
        windshield.position.set(0, 1.68, -1.72);
        const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.22, 1.92, 3.48), boxMat);
        cargo.position.set(0, 1.76, 0.92);
        cargo.castShadow = true;
        const cargoRoof = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.10, 3.52), chromeMat);
        cargoRoof.position.set(0, 2.74, 0.92);
        const accentStripe = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.26, 3.50), cabMat);
        accentStripe.position.set(0, 1.42, 0.92);
        // Rear roll-up shutter door with silver slats, latch handle & rear step bumper!
        const shutter = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.66, 0.06), makeMat(0xe2e8f0, 0.55, 0.2));
        shutter.position.set(0, 1.74, 2.66);
        for (let sy = 1.05; sy <= 2.45; sy += 0.28) {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.03, 0.08), trimMat);
          rib.position.set(0, sy, 2.68);
          grp.add(rib);
        }
        const latch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.10), darkMat);
        latch.position.set(0, 1.02, 2.70);
        const stepBumper = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.16, 0.28), chromeMat);
        stepBumper.position.set(0, 0.52, 2.74);
        // Side mirrors & under-chassis chrome fuel tank
        [-1.12, 1.12].forEach(mx => {
          const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.36, 0.12), darkMat);
          mirror.position.set(mx, 1.64, -2.05);
          grp.add(mirror);
        });
        const fuelTank = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.85, 10), chromeMat);
        fuelTank.rotation.x = Math.PI / 2;
        fuelTank.position.set(-0.98, 0.56, -0.35);
        // Top clearance marker lights on cargo box
        [-0.86, 0, 0.86].forEach(lx => {
          const mk = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.08), tailMat);
          mk.position.set(lx, 2.64, 2.68);
          grp.add(mk);
        });
        grp.add(chassis, cab, deflector, windshield, cargo, cargoRoof, accentStripe, shutter, latch, stepBumper, fuelTank);
      }

      // Front grille slats + license plate + framed headlights & rear brake/turn lights
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.36, 0.08), darkMat);
      grille.position.set(0, 0.86, isBus ? -3.09 : -2.56);
      grp.add(grille);
      [-0.08, 0, 0.08].forEach(gy => {
        const gBar = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.035, 0.10), chromeMat);
        gBar.position.set(0, 0.86 + gy, isBus ? -3.11 : -2.58);
        grp.add(gBar);
      });
      const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.05), plateMat);
      plateR.position.set(0, 0.72, 2.74);
      grp.add(plateR);

      [-0.74, 0.74].forEach(lx => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.08), headMat);
        hl.position.set(lx, 0.86, isBus ? -3.10 : -2.57);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.08), tailMat);
        tl.position.set(lx, 0.78, 2.73);
        const turn = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.20, 0.08), amberMat);
        turn.position.set(lx + Math.sign(lx) * 0.24, 0.78, 2.73);
        grp.add(hl, tl, turn);
      });

      mergeStaticGroupByMaterial(grp);

      const wheels = [];
      [[-1.08, -1.55], [1.08, -1.55], [-1.08, 1.55], [1.08, 1.55]].forEach(([wx, wz]) => {
        const wGrp = new THREE.Group();
        wGrp.position.set(wx, 0.44, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.30, 16), darkMat);
        tire.rotation.z = Math.PI / 2;
        tire.castShadow = true;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 12), chromeMat);
        hub.rotation.z = Math.PI / 2;
        const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 8), trimMat);
        lug.rotation.z = Math.PI / 2;
        wGrp.add(tire, hub, lug);
        mergeStaticGroupByMaterial(wGrp);
        grp.add(wGrp);
        wheels.push(wGrp);
      });

      return { group: grp, wheels, tailMat, halfW: 1.12, halfL: 2.75, isTruck: true };
    }

    function createSnowPlow3D(seed = 0) {
      const grp = new THREE.Group();
      grp.rotation.order = 'YXZ';
      const cabCols = [0xf59e0b, 0xea580c, 0xeab308];
      const cabMat = makeGlossyMat(cabCols[seed % cabCols.length], 0.28, 0.35);
      const bedMat = makeMat(0x475569, 0.7, 0.25);
      const metalMat = makeGlossyMat(0x94a3b8, 0.25, 0.75);
      const darkMat = makeMat(0x0f172a, 0.8, 0.15);
      const glassMat = makeGlossyMat(0xbae6fd, 0.12, 0.5);

      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.56, 4.9), darkMat);
      chassis.position.set(0, 0.62, 0.1);
      chassis.castShadow = true;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 1.85), cabMat);
      cab.position.set(0, 1.48, -0.95);
      cab.castShadow = true;
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.62, 1.9), glassMat);
      windshield.position.set(0, 1.62, -0.95);
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.95, 2.55), bedMat);
      bed.position.set(0, 1.28, 1.25);
      bed.castShadow = true;
      const saltMound = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.32, 2.15), makeMat(0xf1f5f9, 0.92, 0.02));
      saltMound.position.set(0, 1.84, 1.25);

      const beaconBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.26), darkMat);
      beaconBar.position.set(0, 2.21, -0.95);
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.2, 12),
        new THREE.MeshBasicMaterial({ color: 0xfacc15 })
      );
      beacon.position.set(0, 2.34, -0.95);

      const blade = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.78, 0.18), cabMat);
      blade.position.set(0, 0.54, -2.55);
      blade.rotation.y = 0.22;
      blade.rotation.x = -0.18;
      blade.castShadow = true;
      const bladeEdge = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.14, 0.22), metalMat);
      bladeEdge.position.set(0, 0.18, -2.6);
      bladeEdge.rotation.y = 0.22;
      const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.65), metalMat);
      strutL.position.set(-0.62, 0.5, -2.22);
      const strutR = strutL.clone();
      strutR.position.x = 0.62;

      const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      [-0.78, 0.78].forEach(lx => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.08), headMat);
        hl.position.set(lx, 1.0, -1.9);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), tailMat);
        tl.position.set(lx, 0.9, 2.55);
        grp.add(hl, tl);
      });

      grp.add(chassis, cab, windshield, bed, saltMound, beaconBar, blade, bladeEdge, strutL, strutR);
      mergeStaticGroupByMaterial(grp);
      grp.add(beacon);

      const wheels = [];
      [[-1.12, -1.35], [1.12, -1.35], [-1.12, 1.35], [1.12, 1.35]].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 14), darkMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(wx, 0.48, wz);
        w.castShadow = true;
        grp.add(w);
        wheels.push(w);
      });

      return { group: grp, wheels, beacon, tailMat, halfW: 1.24, halfL: 2.58, isPlow: true };
    }

    function createSnowman3D(seed = 0) {
      const grp = new THREE.Group();
      const snowMat = makeMat(0xf8fafc, 0.88, 0.02);
      const coalMat = makeMat(0x0f172a, 0.6, 0.08);
      const scarfCols = [0xef4444, 0x2563eb, 0x16a34a, 0xa855f7];
      const scarfMat = makeMat(scarfCols[seed % scarfCols.length], 0.78, 0.02);

      const bot = new THREE.Mesh(new THREE.SphereGeometry(0.54, 14, 12), snowMat);
      bot.position.y = 0.48; bot.castShadow = true;
      const mid = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 12), snowMat);
      mid.position.y = 1.18; mid.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), snowMat);
      head.position.y = 1.72; head.castShadow = true;

      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.28, 8), makeMat(0xf97316, 0.7));
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 1.72, 0.34);
      [-0.09, 0.09].forEach(ex => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), coalMat);
        eye.position.set(ex, 1.78, 0.25);
        grp.add(eye);
      });
      [1.06, 1.22, 1.36].forEach(by => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), coalMat);
        btn.position.set(0, by, 0.38);
        grp.add(btn);
      });

      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.06, 8, 16), scarfMat);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 1.48;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 14), coalMat);
      brim.position.y = 1.96;
      const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.34, 14), coalMat);
      hatTop.position.y = 2.15;
      const stickMat = makeMat(0x78350f, 0.9);
      [-1, 1].forEach(side => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.62, 6), stickMat);
        arm.position.set(side * 0.56, 1.28, 0);
        arm.rotation.z = side * -1.05;
        grp.add(arm);
      });

      grp.add(bot, mid, head, nose, scarf, brim, hatTop);
      mergeStaticGroupByMaterial(grp);
      grp.traverse(o => { o.frustumCulled = false; });
      return grp;
    }

    function createTreeProp(seed = 0, isSnow = false, forcePine = false) {
      const grp = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 1.9, 12), makeMat(0x8b5a2b, 0.86));
      trunk.position.y = 0.95;
      trunk.castShadow = true;
      grp.add(trunk);

      const leafCols = isSnow ? [0x0f766e, 0x115e59, 0x166534] : [0x22c55e, 0x16a34a, 0x4ade80, 0x15803d];
      const lMat = makeMat(leafCols[seed % leafCols.length], 0.78);
      if (!isSnow && !forcePine && (state.conceptA || seed % 2 === 0)) {
        if (state.conceptA) {
          // Lush multi-clustered Concept A stylized rounded canopy + flared root base!
          const rootBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 0.38, 10), makeMat(0x784421, 0.88));
          rootBase.position.y = 0.19;
          grp.add(rootBase);
          const lMatHi = makeMat(leafCols[(seed + 2) % leafCols.length], 0.76);
          const puffs = [
            { x: 0, y: 2.55, z: 0, r: 1.02, m: lMat },
            { x: 0.68, y: 2.2, z: 0.35, r: 0.76, m: lMatHi },
            { x: -0.68, y: 2.22, z: 0.3, r: 0.74, m: lMat },
            { x: 0.48, y: 2.18, z: -0.52, r: 0.72, m: lMat },
            { x: -0.5, y: 2.25, z: -0.45, r: 0.72, m: lMatHi },
            { x: 0.05, y: 3.18, z: 0.05, r: 0.76, m: lMatHi }
          ];
          puffs.forEach(p => {
            const m = new THREE.Mesh(new THREE.SphereGeometry(p.r, 14, 12), p.m);
            m.position.set(p.x, p.y, p.z);
            m.castShadow = true;
            grp.add(m);
          });
        } else {
          const c1 = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), lMat);
          c1.position.y = 2.45;
          c1.castShadow = true;
          const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.82, 10, 8), lMat);
          c2.position.set(0.55, 2.1, 0.3);
          const c3 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), lMat);
          c3.position.set(-0.5, 2.2, -0.25);
          grp.add(c1, c2, c3);
        }
      } else {
        const cone1 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.9, 8), lMat);
        cone1.position.y = 2.3;
        cone1.castShadow = true;
        if (isSnow) {
          // Non-overlapping frustum + snow cap cone so snowy pines never flicker!
          const upperBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.92, 0.85, 8), lMat);
          upperBase.position.y = 2.95;
          upperBase.castShadow = true;
          const cap = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.72, 8), makeMat(0xf8fafc, 0.85));
          cap.position.y = 3.73;
          grp.add(cone1, upperBase, cap);
        } else {
          const cone2 = new THREE.Mesh(new THREE.ConeGeometry(0.92, 1.5, 8), lMat);
          cone2.position.y = 3.2;
          cone2.castShadow = true;
          grp.add(cone1, cone2);
        }
      }
      // Use the same lush sculpted tree2.glb & evergreen.glb on BOTH Easy and Hard (Snow) levels (snow-dusted in Winter!)
      const usePineGlb = forcePine || (seed % 2 === 1);
      tryAttachGlb(grp, usePineGlb ? 'evergreen' : 'tree2', usePineGlb ? 5.1 : 4.6, 0, 0, isSnow);
      if (state.cullableTrees) state.cullableTrees.push(grp);
      return grp;
    }

    function createDogWalker3D() {
      const grp = new THREE.Group();
      const walker = createStudentCharacter(false, false, { style: 'bob', color: 0x451a03 }, 0x10b981);
      walker.group.scale.setScalar(1.06);
      walker.shirtMat.color.setHex(0x8b5cf6);
      walker.pantsMat.color.setHex(0x334155);
      grp.add(walker.group);

      const pup = createCutePuppy3D();
      pup.group.position.set(0.42, 0, 1.05);
      grp.add(pup.group);

      const leash = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.15, 6), makeMat(0xef4444, 0.5));
      leash.position.set(0.32, 0.56, 0.55);
      leash.rotation.x = 1.15;
      leash.rotation.z = -0.18;
      grp.add(leash);

      grp.traverse(o => { o.frustumCulled = false; });
      return { group: grp, walker, pup };
    }

    function createPramWalker3D(seed = 0) {
      const grp = new THREE.Group();
      const parent = createStudentCharacter(false, false, { style: 'ponytail', color: seed % 2 === 0 ? 0x7c2d12 : 0x1e293b }, 0xf59e0b);
      parent.group.scale.setScalar(1.08);
      parent.shirtMat.color.setHex(seed % 2 === 0 ? 0xec4899 : 0x14b8a6);
      parent.armL.rotation.x = -0.85;
      parent.armR.rotation.x = -0.85;
      grp.add(parent.group);

      const pram = new THREE.Group();
      pram.position.set(0, 0, 0.92);
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), makeMat(0x38bdf8, 0.65));
      hood.position.set(0, 0.68, -0.05);
      const tub = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.85), makeMat(0x0284c7, 0.6));
      tub.position.y = 0.54;
      tub.castShadow = true;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.05), makeMat(0x1e293b, 0.5));
      handle.position.set(0, 0.88, -0.5);
      [[-0.28, -0.3], [0.28, -0.3], [-0.28, 0.3], [0.28, 0.3]].forEach(([wx, wz]) => {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 10), makeMat(0x0f172a, 0.8));
        wh.rotation.z = Math.PI / 2;
        wh.position.set(wx, 0.16, wz);
        pram.add(wh);
      });
      pram.add(hood, tub, handle);
      grp.add(pram);

      grp.traverse(o => { o.frustumCulled = false; });
      return { group: grp, parent };
    }

    function createUprightGoldStar() {
      const shape = new THREE.Shape();
      const outerR = 0.95;
      const innerR = 0.42;
      for (let i = 0; i < 10; i++) {
        const ang = Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outerR : innerR;
        const x = Math.cos(ang) * r;
        const y = Math.sin(ang) * r;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: 3
      });
      geo.center();
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xd97706,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.72
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      return mesh;
    }

    // =========================================================================
    // 6. WORLD GROUPS: HOUSE WORLD, STREET WORLD & 1260m MOUNTAIN TRACK WORLD
    // =========================================================================
    const houseGroup = new THREE.Group();
    const streetGroup = new THREE.Group();
    scene.add(houseGroup);
    scene.add(streetGroup);

    function clearGroup(grp) {
      // Properly dispose per-level procedural geometries & non-shared materials so playing multiple levels on iPad never leaks GPU VRAM!
      grp.traverse(obj => {
        if (!obj.isMesh) return;
        if (obj.geometry && !(obj.geometry.userData && obj.geometry.userData.sharedAsset)) {
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (m && !(m.userData && m.userData.sharedAsset)) {
              m.dispose();
            }
          });
        }
      });
      while (grp.children.length > 0) {
        grp.remove(grp.children[0]);
      }
    }

    function addColliderBox(cx, cz, w, d) {
      state.houseColliders.push({
        minX: cx - w / 2,
        maxX: cx + w / 2,
        minZ: cz - d / 2,
        maxZ: cz + d / 2
      });
    }

    // Connected room & doorway navigation graph (wide-open loops around BOTH TV room & kitchen tables!)
    const HOUSE_NAV_NODES = [
      { id: 0,  room: 'hall',    x:  0.0,  z: -1.55, next: [1, 3, 6] },       // Upper hall (Bedroom & Bath doors)
      { id: 1,  room: 'hall',    x:  0.0,  z:  1.55, next: [0, 2, 8, 12] },   // Mid hall (Living & Kitchen doors)
      { id: 2,  room: 'hall',    x:  0.0,  z:  4.0,  next: [1] },             // Lower hall / Front Door
      { id: 3,  room: 'bedroom', x: -2.0,  z: -1.55, next: [0, 4, 5] },       // Bedroom wide door entry
      { id: 4,  room: 'bedroom', x: -4.4,  z: -1.70, next: [3, 5] },          // Bedroom foot of bed
      { id: 5,  room: 'bedroom', x: -2.2,  z: -3.65, next: [3, 4] },          // Bedroom side of bed
      { id: 6,  room: 'bath',    x:  2.0,  z: -1.55, next: [0, 7] },          // Bathroom wide door entry
      { id: 7,  room: 'bath',    x:  3.1,  z: -3.45, next: [6] },             // Bathroom open center
      { id: 8,  room: 'living',  x: -2.0,  z:  1.55, next: [1, 9, 11] },      // TV Room NE of coffee table
      { id: 9,  room: 'living',  x: -5.05, z:  1.55, next: [8, 10] },         // TV Room NW of coffee table
      { id: 10, room: 'living',  x: -5.05, z:  4.05, next: [9, 11] },         // TV Room SW of coffee table
      { id: 11, room: 'living',  x: -2.1,  z:  4.05, next: [8, 10] },         // TV Room SE of coffee table
      { id: 12, room: 'kitchen', x:  1.72, z:  1.72, next: [1, 13, 15] },     // Kitchen NW of breakfast table
      { id: 13, room: 'kitchen', x:  4.48, z:  1.72, next: [12, 14] },        // Kitchen NE of breakfast table (right by fridge!)
      { id: 14, room: 'kitchen', x:  4.48, z:  4.42, next: [13, 15] },        // Kitchen SE of breakfast table
      { id: 15, room: 'kitchen', x:  1.72, z:  4.42, next: [12, 14] }         // Kitchen SW of breakfast table
    ];

    function findNearestHouseNode(px, pz) {
      let bestId = 0;
      let bestD = Infinity;
      for (let i = 0; i < HOUSE_NAV_NODES.length; i++) {
        const n = HOUSE_NAV_NODES[i];
        const d = Math.hypot(n.x - px, n.z - pz);
        if (d < bestD) { bestD = d; bestId = n.id; }
      }
      return bestId;
    }

    function computeHousePath(startId, goalId, avoidX, avoidZ) {
      if (startId === goalId) return [goalId];
      const dist = new Array(HOUSE_NAV_NODES.length).fill(Infinity);
      const prev = new Array(HOUSE_NAV_NODES.length).fill(-1);
      const visited = new Array(HOUSE_NAV_NODES.length).fill(false);
      dist[startId] = 0;

      for (let iter = 0; iter < HOUSE_NAV_NODES.length; iter++) {
        let u = -1;
        let best = Infinity;
        for (let i = 0; i < HOUSE_NAV_NODES.length; i++) {
          if (!visited[i] && dist[i] < best) { best = dist[i]; u = i; }
        }
        if (u === -1 || u === goalId) break;
        visited[u] = true;
        const nu = HOUSE_NAV_NODES[u];
        for (let j = 0; j < nu.next.length; j++) {
          const v = nu.next[j];
          const nv = HOUSE_NAV_NODES[v];
          const edgeLen = Math.hypot(nv.x - nu.x, nv.z - nu.z);
          const dPlayer = Math.hypot(nv.x - avoidX, nv.z - avoidZ);
          const dangerPenalty = dPlayer < 2.0 ? (2.0 - dPlayer) * 6.5 : 0;
          const alt = dist[u] + edgeLen + dangerPenalty;
          if (alt < dist[v]) {
            dist[v] = alt;
            prev[v] = u;
          }
        }
      }

      const path = [];
      let cur = goalId;
      while (cur !== -1 && cur !== startId) {
        path.push(cur);
        cur = prev[cur];
      }
      path.reverse();
      return path.length > 0 ? path : [goalId];
    }

    function createStolenItemProp3D(kind, bagSpec) {
      const g = new THREE.Group();
      if (kind === 'shoe') {
        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.38), makeMat(0xf8fafc, 0.55));
        sole.position.y = -0.05;
        const upper = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.32), makeGlossyMat(0xef4444, 0.35));
        upper.position.set(0, 0.03, -0.02);
        const toe = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.09, 0.12), makeMat(0xffffff, 0.5));
        toe.position.set(0, 0.0, 0.14);
        const lace = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.12), makeMat(0xfef08a, 0.5));
        lace.position.set(0, 0.105, 0.03);
        g.add(sole, upper, toe, lace);
      } else {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.18), makeMat(bagSpec.color, 0.65));
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.07), makeMat(bagSpec.accent, 0.65));
        p.position.set(0, -0.06, 0.11);
        g.add(b, p);
      }
      return g;
    }

    function buildHouseWorld(isSnow = false, levelId = 1) {
      clearGroup(houseGroup);
      state.houseColliders = [];
      state.taskMeshes = {};
      state.tasks = { teeth: false, bag: false, breakfast: false };

      const lawnTex = (!isSnow && state.conceptA)
        ? getSharedLawnTexture(10, 10, 4)
        : getProceduralTexture(isSnow ? 'snow' : 'grass', isSnow ? 7 : 14, isSnow ? 7 : 14);
      const lawn = new THREE.Mesh(
        new THREE.PlaneGeometry(75, 75),
        new THREE.MeshStandardMaterial({ map: lawnTex, roughness: 0.92 })
      );
      lawn.rotation.x = -Math.PI / 2;
      lawn.position.y = -0.08;
      lawn.receiveShadow = true;
      houseGroup.add(lawn);

      // ---- EXTERIOR: DRIVEWAY, PARKED CAR, PARKED BIKE, PORCH, PICKET FENCE & GARDEN ----
      const driveway = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 15.5),
        new THREE.MeshStandardMaterial({
          map: getProceduralTexture('asphalt', 1, 2),
          roughness: 0.85,
          polygonOffset: true,
          polygonOffsetFactor: -1
        })
      );
      driveway.rotation.x = -Math.PI / 2;
      driveway.position.set(8.6, -0.02, 4.0);
      driveway.receiveShadow = true;
      houseGroup.add(driveway);

      const parkedCar = createCar3D(1, true);
      parkedCar.group.position.set(8.6, 0, 5.1);
      parkedCar.group.rotation.y = Math.PI;
      houseGroup.add(parkedCar.group);

      const parkedBike = createBicycle3D(getEquippedBike());
      parkedBike.group.position.set(6.95, 0, 8.35);
      parkedBike.group.rotation.y = -0.35;
      parkedBike.group.rotation.z = 0.14;
      houseGroup.add(parkedBike.group);

      const porchStep = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.05), makeMat(0xcbd5e1, 0.75, 0.05));
      porchStep.position.set(0, -0.005, 6.62);
      porchStep.receiveShadow = true;
      const welcomeMat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.03, 0.72), makeMat(0x92400e, 0.92, 0.02));
      welcomeMat.position.set(0, 0.08, 6.65);
      houseGroup.add(porchStep, welcomeMat);

      let stepIdx = 0;
      for (let pz = 7.45; pz <= 10.15; pz += 0.88) {
        const stoneMat = makeMat(stepIdx % 2 === 0 ? 0x94a3b8 : 0xa8a29e, 0.82, 0.04);
        const stone = stepIdx % 2 === 0
          ? new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.06, 0.62), stoneMat)
          : new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.58, 0.06, 6), stoneMat);
        if (stepIdx % 2 !== 0) stone.scale.set(1.35, 1, 0.78);
        stone.position.set(Math.sin(pz * 3) * 0.08, -0.02, pz);
        stone.receiveShadow = true;
        houseGroup.add(stone);
        stepIdx++;
      }

      [-1.58, 1.58].forEach(lx => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.12), makeMat(0x1e293b, 0.5));
        post.position.set(lx, 1.65, 6.18);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        bulb.position.set(lx, 1.92, 6.18);
        houseGroup.add(post, bulb);
      });
      const mbPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 0.12), makeMat(0x78350f, 0.8));
      mbPost.position.set(2.05, 0.52, 9.6);
      const mbBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.52), makeMat(0xdc2626, 0.5));
      mbBox.position.set(2.05, 1.1, 9.6);
      houseGroup.add(mbPost, mbBox);

      [-2.05, 2.05].forEach(px => {
        const pot = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.56), makeMat(0xc2410c, 0.78, 0.04));
        pot.position.set(px, 0.22, 6.65); pot.castShadow = true;
        const rim = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 0.64), makeMat(0x9a3412, 0.75, 0.04));
        rim.position.set(px, 0.44, 6.65);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.98, 4), makeMat(0x15803d, 0.82, 0.02));
        cone.rotation.y = Math.PI / 4;
        cone.position.set(px, 0.96, 6.65); cone.castShadow = true;
        houseGroup.add(pot, rim, cone);
      });

      const hedgeMat = makeMat(0x166534, 0.86, 0.02);
      [
        { x: -4.4, z: 6.55, w: 2.5, d: 0.65, h: 0.62 },
        { x: 4.3, z: 6.55, w: 2.6, d: 0.65, h: 0.62 },
        { x: 6.35, z: 2.2, w: 0.58, d: 4.2, h: 0.66 }
      ].forEach(hg => {
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(hg.w, hg.h, hg.d), hedgeMat);
        hedge.position.set(hg.x, hg.h / 2, hg.z);
        hedge.castShadow = true;
        houseGroup.add(hedge);
      });

      const picketMat = makeMat(0xf8fafc, 0.7);
      for (let fx = -10.5; fx <= 5.8; fx += 0.65) {
        if (Math.abs(fx) < 1.65) continue;
        const picket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.82, 0.08), picketMat);
        picket.position.set(fx, 0.41, 10.35);
        picket.castShadow = true;
        houseGroup.add(picket);
      }
      [-6.1, 3.8].forEach(rx => {
        const w = rx < 0 ? 8.8 : 4.2;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, 0.09), picketMat);
        rail.position.set(rx, 0.56, 10.32);
        houseGroup.add(rail);
      });

      const flowerPalette = [0xef4444, 0xfacc15, 0xec4899, 0xa855f7, 0xf97316];
      function addPlanterBox(cx, cz, w, d, rotY = 0, seed = 0) {
        const g = new THREE.Group();
        g.position.set(cx, 0, cz);
        g.rotation.y = rotY;
        const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), makeMat(0x78350f, 0.82, 0.04));
        frame.position.y = 0.14; frame.castShadow = true;
        const soil = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, 0.22, d - 0.16), makeMat(0x451a03, 0.95, 0.02));
        soil.position.y = 0.18;
        g.add(frame, soil);
        const cols = Math.max(2, Math.floor(w / 0.5));
        const rows = Math.max(1, Math.floor(d / 0.55));
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const fx = -w / 2 + 0.3 + (c / Math.max(1, cols - 1)) * (w - 0.6);
            const fz = rows === 1 ? 0 : -d / 2 + 0.28 + (r / (rows - 1)) * (d - 0.56);
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.28, 6), makeMat(0x16a34a, 0.8, 0.02));
            stem.position.set(fx, 0.34, fz);
            const bloom = new THREE.Mesh(
              new THREE.OctahedronGeometry(0.11, 0),
              makeMat(flowerPalette[(c + r + seed) % flowerPalette.length], 0.6, 0.05)
            );
            bloom.position.set(fx, 0.5, fz);
            g.add(stem, bloom);
          }
        }
        houseGroup.add(g);
      }

      addPlanterBox(-4.6, 8.35, 2.2, 0.72, 0, 1);
      addPlanterBox(4.1, 8.35, 2.2, 0.72, 0, 3);
      addPlanterBox(-8.4, -2.2, 1.55, 1.55, Math.PI / 4, 2);
      addPlanterBox(-3.9, -7.7, 2.4, 0.85, 0, 4);
      addPlanterBox(3.9, -7.7, 2.4, 0.85, 0, 0);

      // Flicker-free Octagonal Stone Garden Pond
      const pondGroup = new THREE.Group();
      pondGroup.position.set(-8.6, 0, 4.9);
      const stoneMat1 = makeMat(0x94a3b8, 0.8, 0.05);
      const stoneMat2 = makeMat(0xa8a29e, 0.82, 0.04);
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rimBlock = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.26, 0.32), i % 2 === 0 ? stoneMat1 : stoneMat2);
        rimBlock.position.set(Math.sin(ang) * 1.28, 0.11, Math.cos(ang) * 1.28);
        rimBlock.rotation.y = ang;
        rimBlock.castShadow = true;
        rimBlock.receiveShadow = true;
        pondGroup.add(rimBlock);
      }
      const pondBed = new THREE.Mesh(new THREE.CircleGeometry(1.22, 8), makeMat(0x0c4a6e, 0.95, 0.02));
      pondBed.rotation.x = -Math.PI / 2;
      pondBed.position.y = 0.02;
      const pondWater = new THREE.Mesh(
        new THREE.CircleGeometry(1.2, 8),
        makeGlossyMat(isSnow ? 0xbae6fd : 0x0ea5e9, 0.14, 0.25)
      );
      pondWater.rotation.x = -Math.PI / 2;
      pondWater.position.y = 0.14;
      const lily1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 12, 1, false, 0.3, Math.PI * 1.8), makeMat(0x16a34a, 0.7, 0.02));
      lily1.position.set(-0.35, 0.175, 0.25);
      const lily2 = lily1.clone();
      lily2.scale.setScalar(0.75); lily2.position.set(0.4, 0.175, -0.3); lily2.rotation.y = 2.1;
      const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.16, 6), makeMat(0xf472b6, 0.5, 0.05));
      lotus.position.set(-0.35, 0.25, 0.25);
      pondGroup.add(pondBed, pondWater, lily1, lily2, lotus);
      houseGroup.add(pondGroup);

      // Birdhouse & Doghouse
      const barkMat = makeMat(0x78350f, 0.85);
      const bhGroup = new THREE.Group();
      bhGroup.position.set(-6.6, 0, -4.8);
      const bhPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.65, 0.12), barkMat);
      bhPost.position.y = 0.82; bhPost.castShadow = true;
      const bhBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.42), makeMat(0xfef08a, 0.7, 0.04));
      bhBody.position.y = 1.82; bhBody.castShadow = true;
      const bhRoof = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.34, 4), makeMat(0x2563eb, 0.65, 0.05));
      bhRoof.rotation.y = Math.PI / 4; bhRoof.position.y = 2.2;
      const bhHole = new THREE.Mesh(new THREE.CircleGeometry(0.08, 12), makeMat(0x0f172a, 0.9, 0.02));
      bhHole.position.set(0, 1.84, 0.22);
      bhGroup.add(bhPost, bhBody, bhRoof, bhHole);
      houseGroup.add(bhGroup);

      const dhGroup = new THREE.Group();
      dhGroup.position.set(-8.2, 0, 1.2);
      dhGroup.rotation.y = 0.45;
      const dhBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 1.25), makeMat(0xd97706, 0.8));
      dhBox.position.y = 0.42; dhBox.castShadow = true;
      const dhRoof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.65, 4), makeMat(0x991b1b, 0.75));
      dhRoof.rotation.y = Math.PI / 4; dhRoof.position.y = 1.15;
      const dhArch = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.08), makeMat(0x1e293b, 0.9));
      dhArch.position.set(0, 0.28, 0.63);
      dhGroup.add(dhBox, dhRoof, dhArch);
      if (state.conceptA) tryAttachGlb(dhGroup, 'doghouse', 1.35, 0);
      houseGroup.add(dhGroup);

      [[-10.2, -6.5, 0], [-10.8, 7.6, 1], [10.4, -5.8, 2], [7.8, -8.5, 3], [-0.4, -9.8, 4]].forEach(([tx, tz, s]) => {
        const tr = createTreeProp(s, isSnow);
        tr.position.set(tx, 0, tz);
        houseGroup.add(tr);
      });
      if (isSnow) {
        const yardSnowman = createSnowman3D(1);
        yardSnowman.position.set(-4.6, 0, 8.8);
        yardSnowman.rotation.y = 0.4;
        houseGroup.add(yardSnowman);
      }

      // ---- HOUSE INTERIOR FLOORS ----
      const woodMat = new THREE.MeshStandardMaterial({ map: getProceduralTexture('wood', 2, 2), roughness: 0.82 });
      const bathMat = new THREE.MeshStandardMaterial({ map: getProceduralTexture('bath_tile', 2, 2), roughness: 0.55 });
      const kitchMat = new THREE.MeshStandardMaterial({ map: getProceduralTexture('kitchen_tile', 2, 2), roughness: 0.62 });

      function addFloor(x, z, w, d, mat, y = 0.01) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, y, z);
        m.receiveShadow = true;
        houseGroup.add(m);
      }
      addFloor(-3.5, -3.0, 5.0, 6.0, woodMat, 0.01);
      addFloor(-3.5,  3.0, 5.0, 6.0, woodMat, 0.01);
      addFloor( 3.5, -3.0, 5.0, 6.0, bathMat, 0.01);
      addFloor( 3.5,  3.0, 5.0, 6.0, kitchMat, 0.01);
      addFloor( 0.0,  0.0, 2.0, 11.7, makeMat(0x94a3b8, 0.85), 0.022);
      addFloor( 0.0,  0.4, 1.45, 10.2, makeMat(state.conceptA ? 0xe85d75 : 0xe11d48, 0.88), 0.048);
      addFloor(-3.9, 3.2, 3.6, 3.4, state.conceptA ? new THREE.MeshStandardMaterial({ map: getProceduralTexture('woven_rug', 1, 1), roughness: 0.92 }) : makeMat(0x60a5fa, 0.9), 0.04);

      // ---- HOUSE WALLS + FLUSH CONNECTED FRONT DOOR FRAME & HINGED DOOR ----
      const wallMat = makeMat(state.conceptA ? 0xf8f5ee : 0xdbeafe, 0.82, 0.02);
      const wallTopMat = makeMat(0xf8fafc, 0.6);
      const baseboardMat = makeMat(0xc89f72, 0.75, 0.04);
      const aoShadowMat = new THREE.MeshBasicMaterial({ color: 0x1e1b18, transparent: true, opacity: 0.14, depthWrite: false });
      function addWall(cx, cz, w, d, h = 2.15) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
        wall.position.set(cx, h / 2, cz);
        wall.castShadow = true;
        wall.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.08, d + 0.02), wallTopMat);
        cap.position.set(cx, h + 0.04, cz);
        houseGroup.add(wall, cap);
        if (state.conceptA) {
          // Warm wooden skirting/baseboard + soft floor-wall contact shadow for grounded dollhouse depth!
          const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.16, d + 0.05), baseboardMat);
          base.position.set(cx, 0.08, cz);
          const ao = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.42, d + 0.42), aoShadowMat);
          ao.rotation.x = -Math.PI / 2;
          ao.position.set(cx, 0.018, cz);
          houseGroup.add(base, ao);
        }
        addColliderBox(cx, cz, w, d);
      }

      addWall(0, -6.0, 12.3, 0.3);
      addWall(-6.0, 0, 0.3, 12.3);
      addWall( 6.0, 0, 0.3, 12.3);
      addWall(-3.75, 6.0, 4.5, 0.3);
      addWall( 3.75, 6.0, 4.5, 0.3);

      // Extra-wide room & hallway doorways (2.5m hall throat, 3.22m room doorways) so moving room-to-room is effortless!
      addWall(-3.625, 0.0, 4.75, 0.26);
      addWall( 3.625, 0.0, 4.75, 0.26);

      addWall(-1.05, -4.675, 0.24, 2.65);
      addWall(-1.05,  4.675, 0.24, 2.65);
      addWall( 1.05, -4.675, 0.24, 2.65);
      addWall( 1.05,  4.675, 0.24, 2.65);

      const frameMat = makeMat(0x78350f, 0.68, 0.06);
      const doorWoodMat = makeMat(0x9a3412, 0.62, 0.06);
      const brassMat = makeGlossyMat(0xfacc15, 0.2, 0.8);

      // Wide warm-oak front doorway frame matching the 3.0m wall opening
      [-1.38, 1.38].forEach(jx => {
        const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.86, 0.34), frameMat);
        jamb.position.set(jx, 0.93, 6.0);
        jamb.castShadow = true;
        houseGroup.add(jamb);
      });
      const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.18, 0.38), frameMat);
      doorHeader.position.set(0, 1.94, 6.0);
      doorHeader.castShadow = true;
      const threshold = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.05, 0.34), makeMat(0x94a3b8, 0.7));
      threshold.position.set(0, 0.055, 6.0);
      houseGroup.add(doorHeader, threshold);

      // Wide panelled warm-oak front door (starts SHUT flush in the doorway, smoothly swings open outward once all 3 items are collected!)
      const doorPivot = new THREE.Group();
      doorPivot.position.set(1.30, 0.02, 5.98);
      const doorW = 2.60;
      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW, 1.84, 0.12), doorWoodMat);
      doorLeaf.position.set(-doorW * 0.5, 0.92, 0);
      doorLeaf.castShadow = true;
      // Recessed decorative lower panels + brass bottom kickplate
      [-0.48, 0.48].forEach(px => {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 0.15), makeMat(0x7c2d12, 0.7));
        panel.position.set(-doorW * 0.5 + px, 0.52, 0);
        doorPivot.add(panel);
      });
      const kickPlate = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.12, 0.14, 0.14), brassMat);
      kickPlate.position.set(-doorW * 0.5, 0.10, 0);
      // Bright upper glass window pane with warm wood muntin crossbars
      const winGlass = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.54, 0.14), makeGlossyMat(0xbae6fd, 0.12, 0.45));
      winGlass.position.set(-doorW * 0.5, 1.38, 0);
      const winV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.16), frameMat);
      winV.position.set(-doorW * 0.5, 1.38, 0);
      const winH = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.06, 0.16), frameMat);
      winH.position.set(-doorW * 0.5, 1.38, 0);
      // Brass doorknobs on both sides + hinges
      const knobFront = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), brassMat);
      knobFront.position.set(-doorW + 0.22, 0.92, 0.09);
      const knobBack = knobFront.clone();
      knobBack.position.z = -0.09;
      [0.42, 1.44].forEach(hy => {
        const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 8), brassMat);
        hinge.position.set(-0.02, hy, 0.04);
        doorPivot.add(hinge);
      });
      doorPivot.add(doorLeaf, kickPlate, winGlass, winV, winH, knobFront, knobBack);
      doorPivot.rotation.y = 0; // Starts 100% SHUT!
      houseGroup.add(doorPivot);
      state.frontDoorPivot = doorPivot;
      state.frontDoorOpenedSound = false;

      // ---- TOP-LEFT: BEDROOM ----
      const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.42, 2.54), makeMat(0x5c361e, 0.72, 0.05));
      bedFrame.position.set(-4.5, 0.21, -4.5); bedFrame.castShadow = true;
      const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.24, 2.38), makeMat(0xf8fafc, 0.85, 0.02));
      mattress.position.set(-4.5, 0.48, -4.5);
      const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.16, 1.05, 0.16), makeMat(0x5c361e, 0.72, 0.05));
      headboard.position.set(-4.5, 0.72, -5.7); headboard.castShadow = true;
      [-5.52, -3.48].forEach(px => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.24, 0.18), makeMat(0x451a03, 0.7, 0.05));
        post.position.set(px, 0.78, -5.7);
        houseGroup.add(post);
      });
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.16, 1.66), makeMat(0x2563eb, 0.82, 0.02));
      blanket.position.set(-4.5, 0.62, -4.08); blanket.castShadow = true;
      const sheetFold = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.17, 0.24), makeMat(0xe0f2fe, 0.8, 0.02));
      sheetFold.position.set(-4.5, 0.625, -4.85);
      [-5.0, -4.0].forEach(px => {
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.46), makeMat(0xf8fafc, 0.82, 0.02));
        pillow.position.set(px, 0.66, -5.32); pillow.castShadow = true;
        houseGroup.add(pillow);
      });
      houseGroup.add(bedFrame, mattress, headboard, blanket, sheetFold);
      addColliderBox(-4.5, -4.5, 2.15, 2.55);

      const nightStand = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 0.68), makeMat(0x78350f, 0.72, 0.05));
      nightStand.position.set(-2.85, 0.31, -5.35); nightStand.castShadow = true;
      const nsHandle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.06), makeGlossyMat(0xfacc15, 0.25, 0.7));
      nsHandle.position.set(-2.85, 0.44, -4.99);
      const lampBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.18), makeGlossyMat(0xe2e8f0, 0.25, 0.6));
      lampBase.position.set(-2.85, 0.72, -5.35);
      const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 16), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.35, roughness: 0.6 }));
      lampShade.position.set(-2.85, 0.94, -5.35);
      houseGroup.add(nightStand, nsHandle, lampBase, lampShade);
      addColliderBox(-2.85, -5.35, 0.76, 0.76);

      // ---- TOP-RIGHT: BATHROOM ----
      const vanity = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.82, 0.72), makeMat(0xf1f5f9, 0.55));
      vanity.position.set(3.4, 0.41, -5.42); vanity.castShadow = true;
      const sinkBasin = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.12, 16), makeGlossyMat(0xe0f2fe, 0.12, 0.2));
      sinkBasin.position.set(3.4, 0.85, -5.42);
      const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), makeGlossyMat(0xcbd5e1, 0.15, 0.85));
      faucet.position.set(3.4, 0.95, -5.66);

      const mirrorGrp = new THREE.Group();
      mirrorGrp.position.set(3.4, 1.56, -5.8);
      const mirrorFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 24), makeGlossyMat(0xcbd5e1, 0.18, 0.85));
      mirrorFrame.rotation.x = Math.PI / 2;
      mirrorFrame.scale.set(0.84, 1, 1.15);
      const mirrorGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.06, 24), makeGlossyMat(0xe0f2fe, 0.04, 0.92));
      mirrorGlass.rotation.x = Math.PI / 2;
      mirrorGlass.position.z = 0.02;
      mirrorGlass.scale.set(0.84, 1, 1.15);
      const shine1 = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.56), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
      shine1.position.set(-0.1, 0.06, 0.065); shine1.rotation.z = -0.35;
      const shine2 = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }));
      shine2.position.set(0.08, -0.06, 0.065); shine2.rotation.z = -0.35;
      const lightBar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.09, 0.12), makeGlossyMat(0x94a3b8, 0.25, 0.7));
      lightBar.position.set(0, 0.68, 0.05);
      [-0.28, 0, 0.28].forEach(bx => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
        bulb.position.set(bx, 0.68, 0.12);
        mirrorGrp.add(bulb);
      });
      mirrorGrp.add(mirrorFrame, mirrorGlass, shine1, shine2, lightBar);
      houseGroup.add(vanity, sinkBasin, faucet, mirrorGrp);
      addColliderBox(3.4, -5.42, 1.8, 0.76);

      const tubOuter = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 2.2), makeGlossyMat(0xf8fafc, 0.22, 0.1));
      tubOuter.position.set(5.2, 0.31, -2.55); tubOuter.castShadow = true;
      const tubWater = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.85), makeGlossyMat(0x38bdf8, 0.1, 0.3));
      tubWater.rotation.x = -Math.PI / 2; tubWater.position.set(5.2, 0.635, -2.55);
      houseGroup.add(tubOuter, tubWater);
      addColliderBox(5.2, -2.55, 1.2, 2.25);

      // ---- BOTTOM-LEFT: LIVING ROOM (TV ROOM — wide open loop around coffee table!) ----
      const sofaMat = makeMat(0x0f766e, 0.82, 0.02);
      const sofaDark = makeMat(0x115e59, 0.82, 0.02);
      const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.38, 0.78), sofaDark);
      sofaBase.position.set(-3.8, 0.2, 5.25); sofaBase.castShadow = true;
      [-4.5, -3.8, -3.1].forEach(cx => {
        const cush = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.18, 0.62), sofaMat);
        cush.position.set(cx, 0.46, 5.18); cush.castShadow = true;
        houseGroup.add(cush);
      });
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.62, 0.22), sofaDark);
      sofaBack.position.set(-3.8, 0.68, 5.54); sofaBack.castShadow = true;
      [-4.86, -2.74].forEach(ax => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 0.78), sofaDark);
        arm.position.set(ax, 0.46, 5.25); arm.castShadow = true;
        houseGroup.add(arm);
      });
      const throwPillow = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.14), makeMat(0xf59e0b, 0.8, 0.02));
      throwPillow.position.set(-4.48, 0.7, 5.34); throwPillow.rotation.z = 0.18;
      houseGroup.add(sofaBase, sofaBack, throwPillow);
      addColliderBox(-3.8, 5.25, 2.32, 0.8);

      const coffeeTableTop = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.09, 0.72), makeMat(0x78350f, 0.65, 0.06));
      coffeeTableTop.position.set(-3.6, 0.46, 2.85); coffeeTableTop.castShadow = true;
      [[-0.52, -0.28], [0.52, -0.28], [-0.52, 0.28], [0.52, 0.28]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.08), makeMat(0x451a03, 0.72, 0.05));
        leg.position.set(-3.6 + lx, 0.22, 2.85 + lz);
        houseGroup.add(leg);
      });
      const remote = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.24), makeMat(0x1e293b, 0.5, 0.15));
      remote.position.set(-3.3, 0.52, 2.88); remote.rotation.y = 0.25;
      const plantPot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.2), makeMat(0xc2410c, 0.75, 0.04));
      plantPot.position.set(-3.92, 0.58, 2.82);
      const plantLeaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.26, 6), makeMat(0x16a34a, 0.8, 0.02));
      plantLeaf.position.set(-3.92, 0.77, 2.82);
      houseGroup.add(coffeeTableTop, remote, plantPot, plantLeaf);
      addColliderBox(-3.6, 2.85, 1.25, 0.72);

      const tvCabinet = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.56, 0.48), makeMat(0x451a03, 0.65, 0.08));
      tvCabinet.position.set(-3.8, 0.28, 0.45); tvCabinet.castShadow = true;
      const tvShelf = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 0.05), makeMat(0x1e293b, 0.6, 0.1));
      tvShelf.position.set(-3.8, 0.32, 0.698);
      const tvStandNeck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.1), makeMat(0x0f172a, 0.4, 0.4));
      tvStandNeck.position.set(-3.8, 0.68, 0.44);
      const tvStandBase = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.28), makeMat(0x0f172a, 0.4, 0.4));
      tvStandBase.position.set(-3.8, 0.58, 0.44);
      const tvBezel = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.02, 0.1), makeGlossyMat(0x0f172a, 0.25, 0.4));
      tvBezel.position.set(-3.8, 1.28, 0.45); tvBezel.castShadow = true;
      const tvDisplay = new THREE.Mesh(
        new THREE.PlaneGeometry(1.58, 0.88),
        new THREE.MeshBasicMaterial({ map: getProceduralTexture('tv_screen', 1, 1) })
      );
      tvDisplay.position.set(-3.8, 1.28, 0.525);
      const tvLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
      tvLed.position.set(-3.06, 0.8, 0.525);
      houseGroup.add(tvCabinet, tvShelf, tvStandNeck, tvStandBase, tvBezel, tvDisplay, tvLed);
      addColliderBox(-3.8, 0.45, 1.95, 0.52);

      // ---- BOTTOM-RIGHT: KITCHEN (wide open loop around breakfast table!) ----
      const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.95, 0.82), makeGlossyMat(0xe0f2fe, 0.25, 0.2));
      fridge.position.set(5.32, 0.98, 0.72); fridge.castShadow = true;
      const fHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.08), makeGlossyMat(0x64748b, 0.2, 0.7));
      fHandle.position.set(4.84, 1.2, 0.92);
      const counter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.88, 0.72), makeMat(0x475569, 0.65));
      counter.position.set(3.9, 0.44, 5.42); counter.castShadow = true;
      houseGroup.add(fridge, fHandle, counter);
      addColliderBox(5.30, 0.74, 1.06, 0.94);
      addColliderBox(3.9, 5.42, 3.30, 0.82);

      // ---- CONCEPT A HOUSE UPGRADES (Level 1): OPENED DOORS, WALL ART, FULL KITCHEN, BATHROOM TILES, PERGOLA & LUSH GARDEN! ----
      if (state.conceptA) {
        const oakMat = makeMat(0xb07d4f, 0.68, 0.05);
        const oakDark = makeMat(0x8b5a2b, 0.72, 0.05);
        const creamCab = makeMat(0xfefcf8, 0.55, 0.05);
        const steelMat = makeGlossyMat(0xcbd5e1, 0.22, 0.78);
        const plantGreen = makeMat(0x16a34a, 0.75, 0.02);
        const potTerracotta = makeMat(0xc2410c, 0.78, 0.04);

        // Helper: Potted leafy houseplant
        function addHousePlant(px, pz, sc = 1.0) {
          const pg = new THREE.Group();
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.34, 12), potTerracotta);
          pot.position.y = 0.17; pot.castShadow = true;
          const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 12), makeMat(0x451a03, 0.9));
          soil.position.y = 0.33;
          pg.add(pot, soil);
          for (let lf = 0; lf < 6; lf++) {
            const ang = (lf / 6) * Math.PI * 2;
            const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), plantGreen);
            leaf.scale.set(0.65, 1.35, 0.3);
            leaf.position.set(Math.cos(ang) * 0.16, 0.52 + (lf % 2) * 0.12, Math.sin(ang) * 0.16);
            leaf.rotation.set(Math.sin(ang) * 0.45, -ang, -Math.cos(ang) * 0.45);
            pg.add(leaf);
          }
          pg.scale.setScalar(sc);
          pg.position.set(px, 0.01, pz);
          houseGroup.add(pg);
          addColliderBox(px, pz, 0.44 * sc, 0.44 * sc);
        }

        // Helper: Framed wall painting
        function addWallPainting(px, py, pz, rotY, w, h, skyHex, hillHex, accentHex) {
          const fg = new THREE.Group();
          const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.06), oakDark);
          const canvas = new THREE.Mesh(new THREE.PlaneGeometry(w, h), makeMat(skyHex, 0.7));
          canvas.position.z = 0.036;
          const hill = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.92, h * 0.44), makeMat(hillHex, 0.75));
          hill.position.set(0, -h * 0.24, 0.042);
          const sun = new THREE.Mesh(new THREE.CircleGeometry(Math.min(w, h) * 0.16, 12), makeMat(accentHex, 0.5));
          sun.position.set(w * 0.22, h * 0.18, 0.044);
          fg.add(frame, canvas, hill, sun);
          fg.position.set(px, py, pz);
          fg.rotation.y = rotY;
          houseGroup.add(fg);
        }

        // Interior doorways kept clean & open (no inside doors)

        // 2. BEDROOM UPGRADES: Framed painting, wooden wall clock, filled bookshelf, bedside rug & potted plant!
        addWallPainting(-4.5, 1.58, -5.82, 0, 1.15, 0.68, 0x93c5fd, 0x4ade80, 0xfef08a);
        // Round wooden wall clock
        const clkGrp = new THREE.Group();
        clkGrp.position.set(-2.95, 1.58, -5.82);
        const clkRim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 18), oakDark);
        clkRim.rotation.x = Math.PI / 2;
        const clkFace = new THREE.Mesh(new THREE.CircleGeometry(0.23, 18), makeMat(0xffffff, 0.5));
        clkFace.position.z = 0.036;
        const clkH1 = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.14, 0.02), makeMat(0x1e293b, 0.5));
        clkH1.position.set(0, 0.06, 0.046);
        const clkH2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), makeMat(0x1e293b, 0.5));
        clkH2.position.set(0.05, 0, 0.046);
        clkGrp.add(clkRim, clkFace, clkH1, clkH2);
        houseGroup.add(clkGrp);
        // Wooden open bookshelf with colourful books visible on every shelf!
        const shelfGrp = new THREE.Group();
        shelfGrp.position.set(-1.68, 0, -5.52);
        const sBack = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.65, 0.08), oakDark);
        sBack.position.set(0, 0.825, -0.16); sBack.castShadow = true;
        [-0.44, 0.44].forEach(sx => {
          const sSide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.65, 0.38), oakDark);
          sSide.position.set(sx, 0.825, 0);
          shelfGrp.add(sSide);
        });
        [0.04, 0.44, 0.86, 1.28, 1.64].forEach(sy => {
          const plank = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.38), oakMat);
          plank.position.set(0, sy, 0);
          shelfGrp.add(plank);
        });
        shelfGrp.add(sBack);
        const bookCols = [0xef4444, 0x3b82f6, 0xf59e0b, 0x22c55e, 0xa855f7, 0xec4899];
        [0.22, 0.64, 1.06, 1.44].forEach((sy, sRow) => {
          for (let bk = 0; bk < 5; bk++) {
            const bh = 0.26 + ((bk + sRow) % 2) * 0.05;
            const book = new THREE.Mesh(new THREE.BoxGeometry(0.12, bh, 0.24), makeMat(bookCols[(bk + sRow * 2) % bookCols.length], 0.65));
            book.position.set(-0.3 + bk * 0.15, sy, 0.02);
            shelfGrp.add(book);
          }
        });
        houseGroup.add(shelfGrp);
        addColliderBox(-1.68, -5.52, 0.96, 0.44);
        addFloor(-2.95, -4.2, 0.95, 1.45, makeMat(0xfef3c7, 0.92), 0.032); // Cozy bedside rug
        addHousePlant(-5.45, -0.58, 1.05);

        // 3. BATHROOM UPGRADES: Tiled walls, wooden vanity cabinet, pink towel, bathmat, shower screen & plant!
        const bWallN = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.08), bathMat);
        bWallN.position.set(3.52, 1.06, -5.83);
        const bWallE = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.08), bathMat);
        bWallE.rotation.y = -Math.PI / 2;
        bWallE.position.set(5.83, 1.06, -3.0);
        houseGroup.add(bWallN, bWallE);
        const vanityWood = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.72, 0.74), oakMat);
        vanityWood.position.set(3.4, 0.36, -5.42);
        const towelBar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 8), steelMat);
        towelBar.rotation.z = Math.PI / 2;
        towelBar.position.set(4.85, 1.38, -5.78);
        const pinkTowel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.06), makeMat(0xf472b6, 0.85));
        pinkTowel.position.set(4.85, 1.12, -5.74);
        const showerGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.35, 0.92), new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42, roughness: 0.1 }));
        showerGlass.position.set(4.64, 1.28, -2.05);
        const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), steelMat);
        showerHead.position.set(5.76, 1.35, -1.65);
        addFloor(3.4, -4.35, 1.15, 0.68, makeMat(0xfef3c7, 0.92), 0.032); // Fluffy bathmat
        houseGroup.add(vanityWood, towelBar, pinkTowel, showerGlass, showerHead);
        addHousePlant(1.65, -5.35, 0.95);

        // 4. LIVING ROOM UPGRADES: Framed paintings on walls, sofa pillows, houseplants & cozy books!
        addWallPainting(-5.82, 1.42, 2.1, Math.PI / 2, 0.82, 0.62, 0xfde68a, 0xf97316, 0xef4444);
        addWallPainting(-5.82, 1.42, 3.45, Math.PI / 2, 0.82, 0.62, 0xbae6fd, 0x22c55e, 0xfacc15);
        addWallPainting(-2.25, 1.45, 0.16, 0, 0.64, 0.72, 0xfecdd3, 0x38bdf8, 0xfef08a);
        const pillow2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.30, 0.14), makeMat(0xf472b6, 0.8));
        pillow2.position.set(-3.12, 0.69, 5.34); pillow2.rotation.z = -0.16;
        houseGroup.add(pillow2);
        addHousePlant(-5.35, 0.68, 1.1);
        addHousePlant(-5.42, 4.95, 0.95);

        // 5. FULL CONCEPT A KITCHEN: North stove + kettle + range hood + upper cupboards, East sink + coffee maker + fridge magnets!
        // North wall counter & stove (z = 0.55, x = 2.0..4.55)
        const kNorthCab = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.82, 0.68), creamCab);
        kNorthCab.position.set(3.25, 0.41, 0.52); kNorthCab.castShadow = true;
        const kNorthTop = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.08, 0.74), oakMat);
        kNorthTop.position.set(3.25, 0.86, 0.52);
        const stoveTop = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.62), makeMat(0x1e293b, 0.4));
        stoveTop.position.set(3.25, 0.91, 0.52);
        const ovenDoor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.54, 0.06), makeGlossyMat(0x334155, 0.25, 0.5));
        ovenDoor.position.set(3.25, 0.44, 0.86);
        const yellowKettle = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), makeGlossyMat(0xfacc15, 0.2, 0.3));
        yellowKettle.scale.set(1.0, 0.85, 1.0);
        yellowKettle.position.set(3.38, 1.05, 0.52);
        const rangeHood = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.48, 4), steelMat);
        rangeHood.rotation.y = Math.PI / 4;
        rangeHood.position.set(3.25, 1.72, 0.44);
        const hoodChimney = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.28), steelMat);
        hoodChimney.position.set(3.25, 2.02, 0.36);
        [2.28, 4.22].forEach(ux => {
          const upperCab = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.62, 0.42), oakMat);
          upperCab.position.set(ux, 1.72, 0.38);
          houseGroup.add(upperCab);
        });
        houseGroup.add(kNorthCab, kNorthTop, stoveTop, ovenDoor, yellowKettle, rangeHood, hoodChimney);
        addColliderBox(3.25, 0.54, 2.74, 0.88);

        // East wall sink counter & coffee maker (x = 5.46, z = 2.0..4.5)
        const kEastCab = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 2.5), creamCab);
        kEastCab.position.set(5.46, 0.41, 3.25); kEastCab.castShadow = true;
        const kEastTop = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 2.56), oakMat);
        kEastTop.position.set(5.46, 0.86, 3.25);
        const kSink = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.68), steelMat);
        kSink.position.set(5.46, 0.90, 3.25);
        const kFaucet = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.28, 8), steelMat);
        kFaucet.position.set(5.68, 1.02, 3.25);
        const coffeeMaker = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.24), makeMat(0x1e293b, 0.4));
        coffeeMaker.position.set(5.46, 1.06, 2.32);
        houseGroup.add(kEastCab, kEastTop, kSink, kFaucet, coffeeMaker);
        addColliderBox(5.46, 3.25, 0.86, 2.68);

        // Colourful fridge magnets on the front of the fridge!
        const magCols = [0xef4444, 0xfacc15, 0x3b82f6, 0x22c55e, 0xec4899, 0xf97316];
        for (let mg = 0; mg < 6; mg++) {
          const mag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.03), makeMat(magCols[mg], 0.45));
          mag.position.set(5.05 + (mg % 3) * 0.22, 1.28 + Math.floor(mg / 3) * 0.26, 1.14);
          houseGroup.add(mag);
        }
      }

      const tableGrp = new THREE.Group();
      tableGrp.position.set(3.10, 0, 3.30);
      tableGrp.scale.set(0.68, 1, 0.70);
      const oakMat = makeMat(0xb45309, 0.6, 0.05);
      const darkOakMat = makeMat(0x78350f, 0.68, 0.05);

      const diningTop = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.1, 1.26), oakMat);
      diningTop.position.y = 0.74; diningTop.castShadow = true; diningTop.receiveShadow = true;
      const diningApron = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.1, 1.04), darkOakMat);
      diningApron.position.y = 0.65;
      [[-0.76, -0.52], [0.76, -0.52], [-0.76, 0.52], [0.76, 0.52]].forEach(([lx, lz]) => {
        const dLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.038, 0.72, 10), darkOakMat);
        dLeg.position.set(lx, 0.36, lz);
        dLeg.castShadow = true;
        tableGrp.add(dLeg);
      });

      const runner = new THREE.Mesh(
        new THREE.BoxGeometry(1.78, 0.015, 0.42),
        new THREE.MeshStandardMaterial({ map: getProceduralTexture('table_runner', 3, 1), roughness: 0.85 })
      );
      runner.position.y = 0.802;

      const matColor = makeMat(0xfef3c7, 0.85, 0.02);
      const pm1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.014, 0.34), matColor);
      pm1.position.set(-0.46, 0.802, 0.34);
      const pm2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.014, 0.34), matColor);
      pm2.position.set(0.46, 0.802, -0.34);

      const cBowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), makeGlossyMat(0x38bdf8, 0.2, 0.1));
      cBowl.position.set(-0.46, 0.87, 0.34);
      const cMilk = new THREE.Mesh(new THREE.CircleGeometry(0.145, 14), makeMat(0xffffff, 0.4));
      cMilk.rotation.x = -Math.PI / 2; cMilk.position.set(-0.46, 0.878, 0.34);
      const ojGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.18, 12), makeGlossyMat(0xf97316, 0.15, 0.1));
      ojGlass.position.set(-0.18, 0.88, 0.36);

      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.024, 16), makeGlossyMat(0xf8fafc, 0.2, 0.1));
      plate.position.set(0.46, 0.818, -0.34);
      const toast = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.032, 0.17), makeMat(0xd97706, 0.85));
      toast.position.set(0.46, 0.845, -0.34); toast.rotation.y = 0.22;
      const butter = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.055), makeMat(0xfef08a, 0.5));
      butter.position.set(0.46, 0.868, -0.34);

      const cerealBox = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.24), makeMat(0xeab308, 0.65));
      cerealBox.position.set(0.14, 0.96, 0.02); cerealBox.rotation.y = -0.35; cerealBox.castShadow = true;
      const milkCarton = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.26, 0.13), makeMat(0xf8fafc, 0.5));
      milkCarton.position.set(-0.08, 0.92, -0.04); milkCarton.castShadow = true;
      const milkTop = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.08, 4), makeMat(0x2563eb, 0.5));
      milkTop.rotation.y = Math.PI / 4; milkTop.position.set(-0.08, 1.09, -0.04);

      function buildBreakfastChair(cx, cz, rotY) {
        const ch = new THREE.Group();
        ch.position.set(cx, 0, cz);
        ch.rotation.y = rotY;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.46), darkOakMat);
        seat.position.y = 0.45; seat.castShadow = true;
        const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.4), makeMat(0xef4444, 0.8));
        cushion.position.y = 0.495;
        [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.055), darkOakMat);
          leg.position.set(lx, 0.22, lz);
          ch.add(leg);
        });
        [-0.19, 0.19].forEach(bx => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.54, 0.055), darkOakMat);
          post.position.set(bx, 0.72, -0.19);
          ch.add(post);
        });
        const slat1 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.045), oakMat);
        slat1.position.set(0, 0.91, -0.19);
        const slat2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.04), oakMat);
        slat2.position.set(0, 0.72, -0.19);
        ch.add(seat, cushion, slat1, slat2);
        return ch;
      }
      const chairLeft = buildBreakfastChair(-1.02, 0.12, Math.PI / 2);
      const chairRight = buildBreakfastChair(1.02, -0.12, -Math.PI / 2);

      tableGrp.add(
        diningTop, diningApron, runner, pm1, pm2,
        cBowl, cMilk, ojGlass, plate, toast, butter,
        cerealBox, milkCarton, milkTop, chairLeft, chairRight
      );
      houseGroup.add(tableGrp);
      addColliderBox(3.10, 3.30, 1.76, 1.06);

      // ---- 3 MORNING PICKUP TASKS (Teeth, Bag, Breakfast — bright green high-contrast circles!) ----
      function addTask(key, x, z, ringColor, buildPropFn) {
        const g = new THREE.Group();
        g.position.set(x, 0, z);
        const ring = new THREE.Group();
        const outerRim = new THREE.Mesh(
          new THREE.RingGeometry(0.76, 0.92, 32),
          new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
        );
        outerRim.rotation.x = -Math.PI / 2;
        outerRim.position.y = 0.074;
        const mainRing = new THREE.Mesh(
          new THREE.RingGeometry(0.46, 0.76, 32),
          new THREE.MeshBasicMaterial({ color: ringColor, side: THREE.DoubleSide, transparent: true, opacity: 1.0 })
        );
        mainRing.rotation.x = -Math.PI / 2;
        mainRing.position.y = 0.077;
        const innerRim = new THREE.Mesh(
          new THREE.RingGeometry(0.38, 0.46, 32),
          new THREE.MeshBasicMaterial({ color: 0x86efac, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
        );
        innerRim.rotation.x = -Math.PI / 2;
        innerRim.position.y = 0.078;
        const innerGlow = new THREE.Mesh(
          new THREE.CircleGeometry(0.38, 32),
          new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0.30, depthWrite: false })
        );
        innerGlow.rotation.x = -Math.PI / 2;
        innerGlow.position.y = 0.075;
        ring.add(outerRim, mainRing, innerRim, innerGlow);

        // Soft glowing vertical beacon beam so tasks pop cleanly in the house!
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42, 0.62, 2.2, 16, 1, true),
          new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
        );
        beam.position.y = 1.15;
        const prop = buildPropFn();
        prop.position.y = 0.82;
        g.add(ring, beam, prop);
        houseGroup.add(g);
        state.taskMeshes[key] = { group: g, prop, ring, beam, x, z };
      }

      addTask('teeth', 3.4, -4.15, 0x22c55e, () => {
        const g = new THREE.Group();
        const redHandleMat = makeGlossyMat(0xef4444, 0.22, 0.12);
        const gripMat = makeMat(0xf8fafc, 0.72, 0.04);
        const bristleMat = makeMat(0xffffff, 0.55);
        const tailCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), redHandleMat);
        tailCap.position.set(0.18, -0.26, 0);
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.54, 12), redHandleMat);
        handle.rotation.z = 0.55;
        const gripBand = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.057, 0.18, 12), gripMat);
        gripBand.position.set(0.07, -0.10, 0);
        gripBand.rotation.z = 0.55;
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.24, 10), redHandleMat);
        neck.position.set(-0.18, 0.24, 0);
        neck.rotation.z = 0.42;
        const headPad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.11), redHandleMat);
        headPad.position.set(-0.27, 0.35, 0);
        headPad.rotation.z = 0.42;
        const bristles = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.11, 0.095), bristleMat);
        bristles.position.set(-0.30, 0.41, 0);
        bristles.rotation.z = 0.42;
        const paste = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), makeGlossyMat(0x22c55e, 0.18));
        paste.scale.set(1.45, 0.72, 0.85);
        paste.position.set(-0.33, 0.47, 0);
        g.add(tailCap, handle, gripBand, neck, headPad, bristles, paste);
        tryAttachGlb(g, 'toothbrush', 0.92, 0, -0.45);
        return g;
      });

      const eqBag = getEquippedBag();
      addTask('bag', -5.02, 1.48, 0x22c55e, () => {
        const g = new THREE.Group();
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.24), makeMat(eqBag.color, 0.65));
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.08), makeMat(eqBag.accent, 0.65));
        p.position.set(0, -0.09, 0.14);
        g.add(b, p);
        attachTintedBackpackGlb(g, 0.58, eqBag.color, eqBag.accent, { replaceChildren: true, yOffset: -0.28 });
        return g;
      });

      addTask('breakfast', 4.48, 1.72, 0x22c55e, () => {
        const g = new THREE.Group();
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), makeGlossyMat(0xfacc15, 0.25));
        const milk = new THREE.Mesh(new THREE.CircleGeometry(0.25, 14), makeMat(0xffffff, 0.4));
        milk.rotation.x = -Math.PI / 2; milk.position.y = 0.02;
        const spoon = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8), makeGlossyMat(0xcbd5e1, 0.2, 0.8));
        spoon.position.set(0.14, 0.14, 0); spoon.rotation.z = -0.5;
        g.add(b, milk, spoon);
        tryAttachGlb(g, 'bowl', 0.46, 0, -0.22);
        return g;
      });

      const exitRing = new THREE.Mesh(
        new THREE.RingGeometry(0.92, 1.26, 32),
        new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0.35 })
      );
      exitRing.rotation.x = -Math.PI / 2;
      exitRing.position.set(0, 0.08, 5.5);
      houseGroup.add(exitRing);
      state.exitRing = exitRing;

      // Subtle glowing tap-to-walk target ring inside the house
      const tapMarker = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.36, 20),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      tapMarker.rotation.x = -Math.PI / 2;
      tapMarker.position.y = 0.078;
      tapMarker.visible = false;
      houseGroup.add(tapMarker);
      houseTarget.active = false;
      houseTarget.mesh = tapMarker;

      state.player = createStudentCharacter(false, true, getEquippedHair(), eqBag.color, eqBag.accent, getEquippedHelmet());
      if (state.player.backpack) state.player.backpack.visible = false;
      state.playerX = -3.15;
      state.playerZ = -2.25;
      state.playerRot = 0;
      state.player.group.position.set(state.playerX, 0, state.playerZ);
      houseGroup.add(state.player.group);

      // Load the player's selected 3D rigged character GLB (boy, boy2, girl1, or girl2!)
      const selChar = getSelectedCharacter();
      loadGlbAsset(selChar.id).then(gltf => {
        if (!gltf || !gltf.scene || !state.player || !state.player.group) return;
        // Wrap gltf.scene inside a clean local pivot so SkinnedMesh stays 100% centered at (0,0,0) with zero orbit!
        const model = gltf.scene;
        if (model.parent) model.parent.remove(model);
        model.position.set(0, 0, 0);
        model.rotation.set(0, 0, 0);
        model.scale.set(1, 1, 1);
        model.updateMatrixWorld(true);

        // Compute bounds strictly in local model space (never including player.group world position!)
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = 1.72 / Math.max(0.001, size.y);
        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        normalizeCharacterGlbMaterials(model);
        // Hide procedural body parts so the real 3D boy shines!
        state.player.group.children.forEach(ch => { ch.visible = false; });
        state.player.group.add(model);
        state.player.glbModel = model;
        // Pre-attach the real 3D backpack.glb snugly onto boy.glb's back (revealed once Bag is picked up!)
        const glbBagHolder = new THREE.Group();
        glbBagHolder.position.set(0, 0.68, -0.22);
        glbBagHolder.visible = !!state.tasks.bag;
        attachTintedBackpackGlb(glbBagHolder, 0.54, eqBag.color, eqBag.accent, { replaceChildren: true, rotY: Math.PI });
        state.player.group.add(glbBagHolder);
        state.player.glbBackpack = glbBagHolder;
        // Cache Mixamo skeleton bones & their bind-pose rotations so we can animate him smoothly even when GLB has 0 baked clips!
        const bones = {};
        model.traverse(obj => {
          if (obj.isBone && obj.name) {
            const shortName = obj.name.replace(/^mixamorig:?/i, '');
            bones[shortName] = {
              bone: obj,
              rx: obj.rotation.x,
              ry: obj.rotation.y,
              rz: obj.rotation.z
            };
          }
        });
        state.player.glbBones = bones;

        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          const actions = {};
          gltf.animations.forEach(rawClip => {
            const clip = rawClip.clone();
            // Strip horizontal (X/Z) root-motion translation from Hips so every clip stays 100% centered!
            clip.tracks.forEach(tr => {
              if (/\.position$/i.test(tr.name) && /hips|root/i.test(tr.name)) {
                const vals = tr.values;
                const baseX = vals[0];
                const baseZ = vals[2];
                for (let vi = 0; vi < vals.length; vi += 3) {
                  vals[vi] = baseX;
                  vals[vi + 2] = baseZ;
                }
              }
            });
            actions[rawClip.name.toLowerCase()] = mixer.clipAction(clip);
          });
          const startName = actions.look_around ? 'look_around' : (actions.idle ? 'idle' : Object.keys(actions)[0]);
          if (actions[startName]) actions[startName].play();
          state.player.glbMixer = mixer;
          state.player.glbActions = actions;
          state.player.glbCurAnim = startName;
          state.player.glbIdleTimer = 0;
          state.player.setGlbAnim = (nextName, fade = 0.22) => {
            if (!actions[nextName] || state.player.glbCurAnim === nextName) return;
            const prev = actions[state.player.glbCurAnim];
            const next = actions[nextName];
            next.reset().fadeIn(fade).play();
            if (prev) prev.fadeOut(fade);
            state.player.glbCurAnim = nextName;
          };
        }
      });

      state.puppy = createCutePuppy3D();
      // Drop-in support for real sculpted www/models/puppy.glb (bouncy hop + joyful waddle!)
      loadGlbAsset('puppy').then(gltf => {
        if (!gltf || !gltf.scene || !state.puppy || !state.puppy.group) return;
        const pModel = gltf.scene.clone(true);
        const box = new THREE.Box3().setFromObject(pModel);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = 0.86 / Math.max(0.001, size.y);
        pModel.scale.setScalar(scale);
        pModel.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        pModel.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
            if (obj.material) {
              const pupUniforms = { uTime: { value: 0 }, uMove: { value: 0 }, uWagSpeed: { value: 14.0 } };
              state.puppy.glbUniforms = state.puppy.glbUniforms || [];
              state.puppy.glbUniforms.push(pupUniforms);
              const fixMat = mat => {
                const newMat = createSafePuppyMaterial(mat, 'house_puppy_trot_v1');
                // Smooth GPU vertex animation: lively tail wagging + diagonal 4-paw trot stride!
                newMat.onBeforeCompile = shader => {
                  shader.uniforms.uTime = pupUniforms.uTime;
                  shader.uniforms.uMove = pupUniforms.uMove;
                  shader.uniforms.uWagSpeed = pupUniforms.uWagSpeed;
                  shader.vertexShader = 'uniform float uTime;\nuniform float uMove;\nuniform float uWagSpeed;\n' + shader.vertexShader;
                  shader.vertexShader = shader.vertexShader.replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    float pawMask = smoothstep(0.32, 0.02, position.y);
                    float diagPhase = (position.x * position.z >= 0.0) ? 0.0 : 3.14159;
                    float strideSin = sin(uTime * 16.0 + diagPhase);
                    float strideLift = max(0.0, cos(uTime * 16.0 + diagPhase));
                    transformed.x += strideSin * 0.11 * pawMask * uMove;
                    transformed.y += strideLift * 0.055 * pawMask * uMove;
                    float tailX = smoothstep(-0.18, -0.34, position.x);
                    float tailY = smoothstep(0.28, 0.42, position.y);
                    float tailZ = smoothstep(0.14, 0.05, abs(position.z));
                    float tailMask = tailX * tailY * tailZ;
                    transformed.z += sin(uTime * uWagSpeed) * 0.12 * tailMask;`
                  );
                };
                return newMat;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(fixMat) : fixMat(obj.material);
            }
          }
        });
        state.puppy.group.children.forEach(ch => {
          if (state.puppyState && ch === state.puppyState.mouthProp) return;
          ch.visible = false;
        });
        state.puppy.group.add(pModel);
        state.puppy.glbModel = pModel;
        state.puppy.glbBaseY = pModel.position.y;
        // Re-attach the stolen school bag / shoe right in front of puppy.glb's mouth on Levels 3+!
        if (state.puppyState && state.puppyState.mouthProp) {
          const mp = state.puppyState.mouthProp;
          mp.position.set(0, 0.48, 0.40);
          mp.visible = true;
          state.puppy.group.add(mp);
        }
      });
      const stealMode = levelId >= 3;
      state.puppyStolenKind = stealMode ? 'bag' : null;
      let mouthProp = null;
      if (stealMode) {
        mouthProp = createStolenItemProp3D(state.puppyStolenKind, eqBag);
        mouthProp.position.set(0, 0.44, 0.36);
        mouthProp.rotation.y = state.puppyStolenKind === 'shoe' ? Math.PI / 2 : 0;
        if (state.puppyStolenKind === 'bag') {
          attachTintedBackpackGlb(mouthProp, 0.42, eqBag.color, eqBag.accent, { replaceChildren: true, yOffset: -0.20, rotY: Math.PI });
        }
        state.puppy.group.add(mouthProp);
        if (state.taskMeshes.bag) {
          state.taskMeshes.bag.prop.visible = false;
          state.taskMeshes.bag.x = 0.0;
          state.taskMeshes.bag.z = 2.4;
          state.taskMeshes.bag.group.position.set(0.0, 0, 2.4);
        }
      }
      state.puppyState = {
        onBed: false,
        hopping: false,
        hopT: 0,
        stealing: stealMode,
        nodeId: stealMode ? 8 : 3,
        path: stealMode ? [9, 10, 11, 8] : [],
        replanTimer: 0,
        mouthProp,
        x: stealMode ? -2.1 : -2.95,
        y: 0,
        z: stealMode ? 1.55 : -3.85,
        rot: 0.25
      };
      state.puppy.group.position.set(state.puppyState.x, state.puppyState.y, state.puppyState.z);
      state.puppy.group.rotation.y = state.puppyState.rot;
      houseGroup.add(state.puppy.group);

      updateTaskChipsUI();
    }

    function createBikeShadow3D() {
      const g = new THREE.Group();
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(0.95, 24),
        new THREE.MeshBasicMaterial({
          color: 0x020617,
          transparent: true,
          opacity: 0.42,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3
        })
      );
      disc.rotation.x = -Math.PI / 2;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.92, 1.12, 24),
        new THREE.MeshBasicMaterial({
          color: 0xfacc15,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.01;
      ring.visible = false;
      g.add(disc, ring);
      return { group: g, disc, ring };
    }

    function buildStreetWorld(cfg) {
      clearGroup(streetGroup);
      state.cars = [];
      state.prams = [];
      state.snowmen = [];
      state.ramps = [];
      state.fallenLogs = [];
      state.trailBear = null;
      state.puddles = [];
      state.trailTrees = [];
      state.cullableTrees = [];
      state.fallenLogs = [];
      state.trailBear = null;
      state.hikers = [];
      state.dogWalker = null;
      state.schoolStar = null;
      state.schoolFriends = [];
      state.windowWavers = [];
      const isSnow = !!cfg.isSnow;

      const zStart = 18;
      const finishZ = -cfg.routeLength;
      const finishY = 0;
      const turnStartZ = finishZ + 17.5;
      const turnCx = -TURN_RADIUS;
      const turnCz = turnStartZ;
      const zEnd = -(cfg.routeLength + 36);
      const totalLen = zStart - zEnd;

      function buildCurvedStrip(innerR, outerR, y, segs, texRepeatLen, mat, dirSign = -1) {
        const positions = [];
        const uvs = [];
        const indices = [];
        const arcLen = (Math.PI / 2) * ((innerR + outerR) * 0.5);
        const vMax = arcLen / texRepeatLen;
        const cx = dirSign < 0 ? -TURN_RADIUS : TURN_RADIUS;
        for (let i = 0; i <= segs; i++) {
          const frac = i / segs;
          const th = frac * (Math.PI / 2);
          const cosT = Math.cos(th);
          const sinT = Math.sin(th);
          const xIn  = dirSign < 0 ? (cx + innerR * cosT) : (cx - innerR * cosT);
          const xOut = dirSign < 0 ? (cx + outerR * cosT) : (cx - outerR * cosT);
          positions.push(xIn, y, turnCz - innerR * sinT);
          uvs.push(0, frac * vMax);
          positions.push(xOut, y, turnCz - outerR * sinT);
          uvs.push(1, frac * vMax);
        }
        for (let i = 0; i < segs; i++) {
          const a = i * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          if (dirSign < 0) indices.push(a, b, c, b, d, c);
          else indices.push(a, c, b, b, c, d);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, mat);
        mesh.receiveShadow = true;
        return mesh;
      }

      // Ground lowered to -0.22 with consistent segment density so it never pokes through hills
      const streetGroundTex = !isSnow
        ? getSharedLawnTexture(20, Math.ceil(totalLen / 8), 8)
        : getProceduralTexture('snow', 18, Math.ceil(totalLen / 14));
      const groundMat = new THREE.MeshStandardMaterial({
        map: streetGroundTex,
        roughness: 0.92
      });
      streetGroup.add(buildHillRibbon(160, zStart, zEnd, -0.22, groundMat, 0, Math.ceil(totalLen / 2.2)));

      const straightRoadLen = zStart - turnStartZ;
      const roadSegs = Math.max(8, Math.ceil(straightRoadLen / 2.2));
      const roadMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('asphalt', 1, Math.ceil(straightRoadLen / 12)),
        roughness: 0.84,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1
      });
      streetGroup.add(buildHillRibbon(6.6, zStart, turnStartZ, 0.0, roadMat, 0, roadSegs));

      const curveRoadMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('asphalt', 1, 1),
        roughness: 0.84,
        polygonOffset: true,
        polygonOffsetFactor: -1
      });
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 3.3, TURN_RADIUS + 3.3, 0.01, 32, 12, curveRoadMat, -1));
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 3.3, TURN_RADIUS + 3.3, 0.012, 32, 12, curveRoadMat, 1));

      const exitRoadLen = 52;
      const exitRoadMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('asphalt', 1, Math.ceil(exitRoadLen / 12)),
        roughness: 0.84
      });
      const exitRoad = new THREE.Mesh(new THREE.PlaneGeometry(6.6, exitRoadLen), exitRoadMat);
      exitRoad.rotation.x = -Math.PI / 2;
      exitRoad.rotation.z = Math.PI / 2;
      exitRoad.position.set(turnCx - exitRoadLen / 2, 0.016, turnCz - TURN_RADIUS);
      exitRoad.receiveShadow = true;
      const exitRoadR = exitRoad.clone();
      exitRoadR.position.set(TURN_RADIUS + exitRoadLen / 2, 0.016, turnCz - TURN_RADIUS);
      // Seamless center asphalt bridge joining left & right curves across the front of Sunnyvale School!
      const junctionCap = new THREE.Mesh(new THREE.PlaneGeometry(TURN_RADIUS * 2 + 1.0, 6.6), exitRoadMat);
      junctionCap.rotation.x = -Math.PI / 2;
      junctionCap.position.set(0, 0.015, turnCz - TURN_RADIUS);
      junctionCap.receiveShadow = true;
      streetGroup.add(exitRoad, exitRoadR, junctionCap);

      const dashTex = getProceduralTexture('center_dash', 1, Math.ceil((straightRoadLen - 4) / 5.5));
      const dashMat = new THREE.MeshBasicMaterial({ map: dashTex, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -2 });
      streetGroup.add(buildHillRibbon(0.32, zStart - 4, turnStartZ, 0.045, dashMat, 0, roadSegs));

      const curveDashMat = new THREE.MeshBasicMaterial({
        map: getProceduralTexture('center_dash', 1, 1),
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -2
      });
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 0.16, TURN_RADIUS + 0.16, 0.055, 28, 5.5, curveDashMat, -1));
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 0.16, TURN_RADIUS + 0.16, 0.056, 28, 5.5, curveDashMat, 1));

      const exitDashMat = new THREE.MeshBasicMaterial({
        map: getProceduralTexture('center_dash', 1, Math.ceil(exitRoadLen / 5.5)),
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -2
      });
      const exitDash = new THREE.Mesh(new THREE.PlaneGeometry(0.32, exitRoadLen), exitDashMat);
      exitDash.rotation.x = -Math.PI / 2;
      exitDash.rotation.z = Math.PI / 2;
      exitDash.position.set(turnCx - exitRoadLen / 2, 0.06, turnCz - TURN_RADIUS);
      const exitDashR = exitDash.clone();
      exitDashR.position.set(TURN_RADIUS + exitRoadLen / 2, 0.06, turnCz - TURN_RADIUS);
      streetGroup.add(exitDash, exitDashR);

      const paveMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('pavement', 1, Math.ceil(straightRoadLen / 10)),
        roughness: 0.82
      });
      const curvePaveMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('pavement', 1, 1),
        roughness: 0.82,
        polygonOffset: true,
        polygonOffsetFactor: -1
      });
      streetGroup.add(buildHillRibbon(2.4, zStart, turnStartZ, 0.14, paveMat, -4.5, roadSegs));
      streetGroup.add(buildHillRibbon(2.4, zStart, turnStartZ, 0.14, paveMat, 4.5, roadSegs));
      // Inner curved sidewalks wrap cleanly around both left & right T-junction corners without crossing asphalt!
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 5.7, TURN_RADIUS - 3.3, 0.14, 24, 10, curvePaveMat, -1));
      streetGroup.add(buildCurvedStrip(TURN_RADIUS - 5.7, TURN_RADIUS - 3.3, 0.14, 24, 10, curvePaveMat, 1));

      const exitPaveMat = new THREE.MeshStandardMaterial({
        map: getProceduralTexture('pavement', 1, Math.ceil(exitRoadLen / 10)),
        roughness: 0.82
      });
      const innerExitPave = new THREE.Mesh(new THREE.PlaneGeometry(2.4, exitRoadLen), exitPaveMat);
      innerExitPave.rotation.x = -Math.PI / 2;
      innerExitPave.rotation.z = Math.PI / 2;
      innerExitPave.position.set(turnCx - exitRoadLen / 2, 0.14, turnCz - TURN_RADIUS + 4.5);
      innerExitPave.receiveShadow = true;
      const innerExitPaveR = innerExitPave.clone();
      innerExitPaveR.position.set(TURN_RADIUS + exitRoadLen / 2, 0.14, turnCz - TURN_RADIUS + 4.5);
      // Continuous far-side sidewalk running cleanly across the entire school front from left road to right road!
      const fullTopPaveLen = exitRoadLen * 2 + TURN_RADIUS * 2;
      const fullTopPave = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, fullTopPaveLen),
        new THREE.MeshStandardMaterial({ map: getProceduralTexture('pavement', 1, Math.ceil(fullTopPaveLen / 10)), roughness: 0.82 })
      );
      fullTopPave.rotation.x = -Math.PI / 2;
      fullTopPave.rotation.z = Math.PI / 2;
      fullTopPave.position.set(0, 0.14, turnCz - TURN_RADIUS - 4.5);
      fullTopPave.receiveShadow = true;
      streetGroup.add(innerExitPave, innerExitPaveR, fullTopPave);

      const houseColors = state.conceptA
        ? [0xe06d53, 0x4e89ae, 0xf5ecd7, 0x81b29a, 0xf2cc8f]
        : [0xfef3c7, 0xfecdd3, 0xdbeafe, 0xdcfce7, 0xffedd5];
      const roofColors = state.conceptA
        ? [0xb94a3e, 0x3b4d63, 0x7c5338, 0x2d4a6e]
        : [0x991b1b, 0x334155, 0x92400e, 0x1e3a8a];
      const lampPostMat = makeMat(0x1e293b, 0.5, 0.4);
      const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const whiteTrimMat = makeMat(0xf8fafc, 0.65, 0.04);
      const hedgeGreenMat = makeMat(0x16a34a, 0.82, 0.02);
      const flowerBoxCols = [0xf43f5e, 0xfacc15, 0xf97316, 0xa855f7, 0xec4899];

      for (let z = -12; z > turnStartZ + 8; z -= 14) {
        const y = getRoadHeight(z);
        [-1, 1].forEach((side, sIdx) => {
          const seed = Math.abs(Math.floor(z)) + sIdx * 7;
          if (seed % 3 !== 0) {
            const hGrp = new THREE.Group();
            const wallCol = houseColors[seed % houseColors.length];
            const roofCol = isSnow ? 0xe2e8f0 : roofColors[seed % roofColors.length];
            const shutterCol = roofColors[(seed + 1) % roofColors.length];
            const wallMat = makeMat(wallCol, 0.76, 0.02);
            const roofMat = makeMat(roofCol, 0.70, 0.04);
            const shutterMat = makeMat(shutterCol, 0.66, 0.04);
            const glassMat = makeGlossyMat(0x93c5fd, 0.12, 0.55);
            const stoneMat = makeMat(0x94a3b8, 0.86, 0.04);

            // Grounded stone foundation + main two-story house body + crisp white corner trim
            const foundation = new THREE.Mesh(new THREE.BoxGeometry(6.42, 0.42, 7.42), stoneMat);
            foundation.position.y = 0.21;
            const hBody = new THREE.Mesh(new THREE.BoxGeometry(6.2, 4.35, 7.2), wallMat);
            hBody.position.y = 2.52; hBody.castShadow = true; hBody.receiveShadow = true;
            // White fascia / eave cornice trim under the roofline
            const eaveTrim = new THREE.Mesh(new THREE.BoxGeometry(6.62, 0.22, 7.62), whiteTrimMat);
            eaveTrim.position.y = 4.68;
            // Crisp white corner boards
            [[-3.08, -3.58], [3.08, -3.58], [-3.08, 3.58], [3.08, 3.58]].forEach(([cx, cz]) => {
              const corner = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.35, 0.18), whiteTrimMat);
              corner.position.set(cx, 2.52, cz);
              hGrp.add(corner);
            });

            // Clean pitched hip roof + cozy front dormer window facing the street
            const hRoof = new THREE.Mesh(new THREE.ConeGeometry(5.75, 2.55, 4), roofMat);
            hRoof.rotation.y = Math.PI / 4; hRoof.position.y = 5.95; hRoof.castShadow = true;
            const dormerBox = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.05, 1.5), wallMat);
            dormerBox.position.set(-side * 1.95, 5.25, 0.05);
            const dormerRoof = new THREE.Mesh(new THREE.ConeGeometry(1.22, 0.65, 4), roofMat);
            dormerRoof.rotation.y = Math.PI / 4;
            dormerRoof.position.set(-side * 1.95, 6.08, 0.05);
            const dormerFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.88), whiteTrimMat);
            dormerFrame.position.set(-side * 2.66, 5.25, 0.05);
            const dormerGlass = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.56, 0.72), glassMat);
            dormerGlass.position.set(-side * 2.68, 5.25, 0.05);

            // Brick chimney with crisp stone cap
            const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.88, 2.2, 0.88), makeMat(0xb45309, 0.85));
            chimney.position.set(side * 1.4, 5.85, -1.85);
            const chimCap = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.18, 1.04), whiteTrimMat);
            chimCap.position.set(side * 1.4, 7.0, -1.85);

            // Framed wooden front door with white doorframe, brass handle & covered porch
            const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.08, 1.22), whiteTrimMat);
            doorFrame.position.set(-side * 3.12, 1.42, 0.05);
            const door = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.92, 1.02), shutterMat);
            door.position.set(-side * 3.16, 1.36, 0.05);
            const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), makeGlossyMat(0xfacc15, 0.2, 0.8));
            knob.position.set(-side * 3.28, 1.32, 0.36);

            const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.16, 3.55), roofMat);
            porchRoof.position.set(-side * 3.84, 2.62, 0.05);
            porchRoof.rotation.z = side * 0.14;
            const porchTrim = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.08, 3.6), whiteTrimMat);
            porchTrim.position.set(-side * 3.84, 2.52, 0.05);
            porchTrim.rotation.z = side * 0.14;
            const porchDeck = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.32, 3.45), stoneMat);
            porchDeck.position.set(-side * 3.82, 0.16, 0.05);
            const porchStep = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.16, 1.55), stoneMat);
            porchStep.position.set(-side * 4.82, 0.08, 0.05);
            [-1.52, 1.62].forEach(pz => {
              const col = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 2.25, 8), whiteTrimMat);
              col.position.set(-side * 4.46, 1.42, pz);
              hGrp.add(col);
            });

            // Helper to build crisp framed windows with shutters, cross muntins & blooming flower boxes
            const addWindow = (wx, wy, wz, alongZ, withBox) => {
              const wg = new THREE.Group();
              const frame = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.18 : 1.48, 1.28, alongZ ? 1.48 : 0.18), whiteTrimMat);
              const pane = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.22 : 1.28, 1.08, alongZ ? 1.28 : 0.22), glassMat);
              const vBar = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.26 : 0.08, 1.12, alongZ ? 0.08 : 0.26), whiteTrimMat);
              const hBar = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.26 : 1.32, 0.08, alongZ ? 1.32 : 0.26), whiteTrimMat);
              wg.add(frame, pane, vBar, hBar);
              // Colored wooden shutters flanking each window
              [-0.92, 0.92].forEach(so => {
                const sh = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.16 : 0.32, 1.22, alongZ ? 0.32 : 0.16), shutterMat);
                if (alongZ) sh.position.z = so; else sh.position.x = so;
                wg.add(sh);
              });
              if (withBox) {
                const fBox = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? 0.34 : 1.52, 0.22, alongZ ? 1.52 : 0.34), makeMat(0x92400e, 0.82));
                fBox.position.set(alongZ ? -side * 0.1 : 0, -0.70, alongZ ? 0 : 0.1);
                wg.add(fBox);
                for (let fl = 0; fl < 4; fl++) {
                  const flm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), makeMat(flowerBoxCols[(seed + fl) % flowerBoxCols.length], 0.55));
                  const off = -0.48 + fl * 0.32;
                  flm.position.set(alongZ ? -side * 0.14 : off, -0.52, alongZ ? off : 0.14);
                  wg.add(flm);
                }
              }
              wg.position.set(wx, wy, wz);
              hGrp.add(wg);
            };
            // Front street-facing windows (2 downstairs, 2 upstairs)
            [-2.05, 2.15].forEach(wz => {
              addWindow(-side * 3.12, 1.72, wz, true, true);
              addWindow(-side * 3.12, 3.55, wz, true, false);
            });
            // Side wall windows facing the approaching bike camera (+Z) so houses look detailed as you ride up!
            [-1.35, 1.35].forEach(wx => {
              addWindow(wx, 1.72, 3.62, false, true);
              addWindow(wx, 3.55, 3.62, false, false);
            });

            // White picket fence or trimmed green hedge + stone front walkway!
            if (seed % 2 === 0) {
              const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 7.0), whiteTrimMat);
              rail.position.set(-side * 4.95, 0.54, 0);
              hGrp.add(rail);
              for (let fz = -3.2; fz <= 3.25; fz += 0.54) {
                if (Math.abs(fz) < 0.85) continue;
                const pk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.80, 0.14), whiteTrimMat);
                pk.position.set(-side * 4.95, 0.40, fz);
                hGrp.add(pk);
              }
            } else {
              [-2.15, 2.25].forEach(hz => {
                const hedge = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.72, 2.45), hedgeGreenMat);
                hedge.position.set(-side * 4.95, 0.36, hz);
                hGrp.add(hedge);
              });
            }

            hGrp.add(foundation, hBody, eaveTrim, hRoof, dormerBox, dormerRoof, dormerFrame, dormerGlass, chimney, chimCap, doorFrame, door, knob, porchRoof, porchTrim, porchDeck, porchStep);
            mergeStaticGroupByMaterial(hGrp);
            hGrp.position.set(side * 10.6, y - 0.18, z);
            streetGroup.add(hGrp);
            if (state.cullableTrees) state.cullableTrees.push(hGrp);
          } else {
            const treeSeed = Math.floor(Math.random() * 1000);
            const tr = createTreeProp(treeSeed, isSnow);
            tr.position.set(side * (8.1 + Math.random() * 1.1), y - 0.18, z + (Math.random() - 0.5) * 1.4);
            tr.scale.setScalar(1.08 + Math.random() * 0.34);
            streetGroup.add(tr);
          }

          // Cozy street lamps (+ mailboxes in Concept A!) lining the sidewalk edges
          if (Math.abs(Math.floor(z)) % 28 === 12) {
            const lamp = new THREE.Group();
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.8, 8), lampPostMat);
            pole.position.y = 1.9;
            const arm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.08), lampPostMat);
            arm.position.set(-side * 0.35, 3.72, 0);
            const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), lampGlowMat);
            globe.position.set(-side * 0.68, 3.58, 0);
            lamp.add(pole, arm, globe);
            mergeStaticGroupByMaterial(lamp);
            lamp.position.set(side * 5.85, y + 0.1, z + 5);
            streetGroup.add(lamp);
            if (state.cullableTrees) state.cullableTrees.push(lamp);

            if (state.conceptA) {
              const mbGrp = new THREE.Group();
              const mbP = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 0.1), makeMat(0x78350f, 0.8));
              mbP.position.y = 0.47;
              const mbB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.46), makeMat(side > 0 ? 0xf8fafc : 0x3b82f6, 0.5));
              mbB.position.y = 1.0;
              const mbFlag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.08), makeMat(0xef4444, 0.5));
              mbFlag.position.set(side * 0.16, 1.06, 0.05);
              mbGrp.add(mbP, mbB, mbFlag);
              mbGrp.position.set(side * 6.05, y + 0.12, z - 2.2);
              streetGroup.add(mbGrp);
              if (state.cullableTrees) state.cullableTrees.push(mbGrp);
            }
          }
        });
      }

      // Keep trees completely outside the left bus carpark (x in [-26, -11]) and frame both left & right school exit roads!
      [-31, -40, -49].forEach((tx, idx) => {
        const tr1 = createTreeProp(idx + 2, isSnow);
        tr1.position.set(tx, -0.18, turnCz - TURN_RADIUS - 8.2);
        tr1.scale.setScalar(1.2);
        const tr2 = createTreeProp(idx + 5, isSnow);
        tr2.position.set(tx + 9, -0.18, turnCz - TURN_RADIUS + 8.6);
        tr2.scale.setScalar(1.15);
        streetGroup.add(tr1, tr2);
      });
      [18, 28, 38].forEach((tx, idx) => {
        const trR = createTreeProp(idx + 3, isSnow);
        trR.position.set(tx, -0.18, turnCz - TURN_RADIUS + 8.6);
        trR.scale.setScalar(1.18);
        streetGroup.add(trR);
      });

      const speedBumpTex = getProceduralTexture(isSnow ? 'speed_bump_snow' : 'speed_bump', 1, 1);
      const slowSignFaceMat = new THREE.MeshBasicMaterial({
        map: getProceduralTexture('slow_sign', 1, 1),
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });
      const slowPostMat = makeGlossyMat(0x64748b, 0.35, 0.65);
      const slowBackMat = makeMat(0x1e293b, 0.6, 0.2);
      const coneBaseMat = makeMat(isSnow ? 0xcbd5e1 : 0x1e293b, 0.85, 0.05);
      const poleTipMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const rampZones = [];
      for (let i = 0; i < cfg.rampCount; i++) {
        const frac = (i + 0.65) / (cfg.rampCount + 0.5);
        const rz = -(26 + frac * (cfg.routeLength - 62));
        const rx = 0; // Full-width speed bump crossing BOTH lanes of the road!
        const ry = getRoadHeight(rz);

        const rampGrp = new THREE.Group();
        // Full-width residential curved Speed Bump (tarmac on Easy Lv 1-5; snow-covered on Snow Lv 6-10!)
        const rampMat = new THREE.MeshStandardMaterial({
          map: speedBumpTex,
          roughness: isSnow ? 0.82 : 0.72,
          emissive: 0x000000,
          emissiveIntensity: 0
        });
        const bumpWidth = 6.38; // Spans both lanes cleanly between left & right kerbs (±3.19m)
        const humpGeo = new THREE.PlaneGeometry(bumpWidth, 3.85, 4, 16);
        humpGeo.rotateX(-Math.PI / 2); // Lies flat in XZ, u across X, v forward along -Z
        const hPos = humpGeo.attributes.position;
        for (let vi = 0; vi < hPos.count; vi++) {
          const vz = hPos.getZ(vi); // [-1.925 .. +1.925]
          const tH = (vz + 1.925) / 3.85; // 0 at far edge (-Z), 1 at near edge (+Z)
          hPos.setY(vi, Math.sin(tH * Math.PI) * 0.54);
        }
        humpGeo.computeVertexNormals();
        const humpMesh = new THREE.Mesh(humpGeo, rampMat);
        humpMesh.position.y = 0.02;
        humpMesh.castShadow = true;
        humpMesh.receiveShadow = true;
        rampGrp.add(humpMesh);

        // Solid side cheeks closing the left & right arched edges + yellow reflective road studs
        const cheekShape = new THREE.Shape();
        cheekShape.moveTo(-1.925, 0);
        for (let s = 0; s <= 12; s++) {
          const tH = s / 12;
          cheekShape.lineTo(-1.925 + tH * 3.85, Math.sin(tH * Math.PI) * 0.54);
        }
        cheekShape.lineTo(1.925, 0);
        cheekShape.closePath();
        const cheekGeo = new THREE.ShapeGeometry(cheekShape);
        cheekGeo.rotateY(-Math.PI / 2);
        const halfBW = bumpWidth * 0.5;
        [-halfBW, halfBW].forEach(ex => {
          const cheek = new THREE.Mesh(cheekGeo, coneBaseMat);
          cheek.position.set(ex, 0.02, 0);
          if (ex > 0) cheek.rotation.y = Math.PI;
          const refl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.28), poleTipMat);
          refl.position.set(ex + Math.sign(ex) * 0.06, 0.14, 0.85);
          rampGrp.add(cheek, refl);
        });

        mergeStaticGroupByMaterial(rampGrp);
        rampGrp.position.set(rx, ry, rz);
        rampGrp.rotation.x = getRoadSlope(rz);
        streetGroup.add(rampGrp);
        if (state.cullableTrees) state.cullableTrees.push(rampGrp);

        // "SLOW" speed-bump road sign on the left pavement edge right beside each speed bump!
        const slowSignGrp = new THREE.Group();
        const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.35, 8), slowPostMat);
        sPole.position.y = 1.175;
        sPole.castShadow = true;
        const sBoard = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 0.08), slowBackMat);
        sBoard.position.set(0, 2.18, 0);
        sBoard.castShadow = true;
        const sFace = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.08), slowSignFaceMat);
        sFace.position.set(0, 2.18, 0.055);
        slowSignGrp.add(sPole, sBoard, sFace);
        const signZ = rz + 2.4;
        slowSignGrp.position.set(-5.45, getRoadHeight(signZ) + 0.14, signZ);
        slowSignGrp.rotation.y = 0.18;
        streetGroup.add(slowSignGrp);
        if (state.cullableTrees) state.cullableTrees.push(slowSignGrp);

        state.ramps.push({ x: rx, z: rz, laneIdx: -1, halfW: 3.25, fullWidth: true, used: false, mat: rampMat });
        rampZones.push({ z: rz, laneIdx: 1 }, { z: rz, laneIdx: 2 });
      }

      // Summer levels have NO water puddles; Winter levels place ice strictly at the bottoms (valleys) of hills!
      if (isSnow && cfg.puddleCount > 0) {
        const valleys = [];
        for (let z = -26; z >= -(cfg.routeLength - 34); z -= 1) {
          const h = getRoadHeight(z);
          const hPrev = getRoadHeight(z + 1);
          const hNext = getRoadHeight(z - 1);
          if (h <= hPrev && h <= hNext && (h < getRoadHeight(z + 4) - 0.05 || h < getRoadHeight(z - 4) - 0.05)) {
            if (valleys.length === 0 || Math.abs(valleys[valleys.length - 1] - z) > 12) {
              valleys.push(z);
            }
          }
        }
        const iceMat = new THREE.MeshStandardMaterial({
          color: 0xbae6fd,
          roughness: 0.04,
          metalness: 0.42,
          transparent: true,
          opacity: 0.88,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -3
        });
        const iceRimMat = new THREE.MeshStandardMaterial({
          color: 0xf0f9ff,
          roughness: 0.25,
          metalness: 0.1,
          transparent: true,
          opacity: 0.78,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -2
        });
        const iceGlintMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.55,
          polygonOffset: true,
          polygonOffsetFactor: -5,
          polygonOffsetUnits: -4
        });
        function makeOrganicIceGeo(rx, rz, seedVal, shrink, worldZ, baseY) {
          const pts = [];
          const steps = 28;
          for (let s = 0; s < steps; s++) {
            const a = (s / steps) * Math.PI * 2;
            const wobble =
              1.0 +
              0.16 * Math.sin(a * 3.0 + seedVal * 1.7) +
              0.10 * Math.cos(a * 5.0 - seedVal * 2.3) +
              0.06 * Math.sin(a * 2.0 + seedVal * 0.9);
            pts.push(new THREE.Vector2(Math.cos(a) * rx * wobble * shrink, Math.sin(a) * rz * wobble * shrink));
          }
          const shape = new THREE.Shape(pts);
          const geo = new THREE.ShapeGeometry(shape, 18);
          geo.rotateX(-Math.PI / 2);
          // Conform every vertex directly to the exact road hill curve so no asphalt or center dashes ever poke through!
          const posAttr = geo.attributes.position;
          for (let vi = 0; vi < posAttr.count; vi++) {
            const vz = posAttr.getZ(vi);
            posAttr.setY(vi, getRoadHeight(worldZ + vz) - baseY);
          }
          posAttr.needsUpdate = true;
          geo.computeVertexNormals();
          return geo;
        }
        const signPostMat = makeGlossyMat(0x64748b, 0.35, 0.65);
        const signBackMat = makeMat(0x1e293b, 0.6, 0.2);
        const iceSignFaceMat = new THREE.MeshBasicMaterial({
          map: getProceduralTexture('ice_sign', 1, 1),
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        });
        for (let i = 0; i < valleys.length; i++) {
          const pz = valleys[i];
          if (rampZones.some(r => Math.abs(r.z - pz) < 6.5)) continue;
          const laneIdx = (i % 2 === 0) ? 2 : 1;
          const px = LANES[laneIdx];
          const py = getRoadHeight(pz);
          const iceGrp = new THREE.Group();
          const rimMesh = new THREE.Mesh(makeOrganicIceGeo(1.48, 2.38, i + 1, 1.0, pz, py), iceRimMat);
          rimMesh.position.y = 0.075;
          const coreMesh = new THREE.Mesh(makeOrganicIceGeo(1.48, 2.38, i + 1, 0.87, pz, py), iceMat);
          coreMesh.position.y = 0.088;
          const miniZ = pz + 1.35;
          const miniPuddle = new THREE.Mesh(makeOrganicIceGeo(0.42, 0.56, i + 7, 1.0, miniZ, py), iceMat);
          miniPuddle.position.set(laneIdx === 2 ? -1.15 : 1.15, 0.084, 1.35);
          iceGrp.add(rimMesh, coreMesh, miniPuddle);
          iceGrp.position.set(px, py, pz);
          streetGroup.add(iceGrp);
          state.puddles.push({ x: px, z: pz, halfW: 1.25, halfL: 2.1, isIce: true });

          // "WARNING ICE!" road sign on the pavement edge right beside the ice patch
          const signGrp = new THREE.Group();
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.35, 8), signPostMat);
          pole.position.y = 1.175;
          pole.castShadow = true;
          const board = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.18, 0.08), signBackMat);
          board.position.set(0, 2.15, 0);
          board.castShadow = true;
          const face = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.08), iceSignFaceMat);
          face.position.set(0, 2.15, 0.055);
          signGrp.add(pole, board, face);
          const signX = laneIdx === 2 ? 5.45 : -5.45;
          const signZ = pz + 2.3;
          signGrp.position.set(signX, getRoadHeight(signZ) + 0.14, signZ);
          signGrp.rotation.y = laneIdx === 2 ? -0.18 : 0.18;
          streetGroup.add(signGrp);
        }
      }

      const snowmanZones = [];
      if (isSnow && cfg.snowmanCount) {
        for (let i = 0; i < cfg.snowmanCount; i++) {
          const laneIdx = i % 2 === 0 ? 0 : 3;
          const frac = (i + 0.5) / (cfg.snowmanCount + 0.4);
          const sz = -(22 + frac * (cfg.routeLength - 52));
          const sx = LANES[laneIdx];
          const sm = createSnowman3D(i);
          sm.position.set(sx, getRoadHeight(sz) + 0.14, sz);
          sm.rotation.y = laneIdx === 0 ? 0.45 : -0.45;
          streetGroup.add(sm);
          if (state.cullableTrees) state.cullableTrees.push(sm);
          state.snowmen.push({ x: sx, z: sz, laneIdx });
          snowmanZones.push({ z: sz, laneIdx });
        }
      }

      function findClearPavementZ(prefZ) {
        let z = prefZ;
        for (let tries = 0; tries < 10; tries++) {
          const nearRamp = rampZones.some(r => Math.abs(r.z - z) < 7);
          const nearSnowman = snowmanZones.some(s => Math.abs(s.z - z) < 6);
          if (!nearRamp && !nearSnowman) return z;
          z -= 6;
        }
        return Math.max(turnStartZ + 6, z);
      }

      const dwLaneIdx = cfg.id % 2 === 0 ? 0 : 3;
      const dwZ = findClearPavementZ(-(cfg.routeLength * 0.45));
      const dwObj = createDogWalker3D();
      dwObj.group.position.set(LANES[dwLaneIdx], getRoadHeight(dwZ) + 0.14, dwZ);
      streetGroup.add(dwObj.group);
      if (state.cullableTrees) state.cullableTrees.push(dwObj.group);
      state.dogWalker = {
        obj: dwObj,
        laneIdx: dwLaneIdx,
        x: LANES[dwLaneIdx],
        z: dwZ,
        dir: 1,
        speed: 2.0 + cfg.id * 0.12,
        stopped: false
      };

      for (let i = 0; i < cfg.pramCount; i++) {
        const laneIdx = i % 2 === 0 ? 3 : 0;
        const frac = (i + 0.5) / (cfg.pramCount + 0.5);
        const pz = findClearPavementZ(-(24 + frac * (cfg.routeLength - 54)));
        const pObj = createPramWalker3D(i);
        pObj.group.position.set(LANES[laneIdx], getRoadHeight(pz) + 0.14, pz);
        streetGroup.add(pObj.group);
        if (state.cullableTrees) state.cullableTrees.push(pObj.group);
        state.prams.push({
          obj: pObj,
          laneIdx,
          x: LANES[laneIdx],
          z: pz,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.5 + cfg.id * 0.1,
          stopped: false
        });
      }

      for (let i = 0; i < cfg.carCount; i++) {
        const laneIdx = i % 2 === 0 ? 1 : 2;
        const dir = laneIdx === 1 ? 1 : -1;
        const pathInfo = getCarPathInfo(laneIdx);
        // Generous 72m+ clear runway at the start before the first oncoming vehicle appears!
        const firstCarS = 84;
        const spacing = (pathInfo.total - (firstCarS + 10)) / Math.max(1, cfg.carCount);
        const s = firstCarS + i * spacing;
        const pose = sampleCarPath(s, laneIdx, dir);
        const usePlow = isSnow && (i % 2 === 0);
        const useBus = !isSnow && ((i === 1 && cfg.carCount <= 2) || (i > 0 && i % 3 === 0));
        const useTruck = !usePlow && !useBus && (i % 3 === 1);
        const veh = usePlow
          ? createSnowPlow3D(i)
          : (useBus ? createTruck3D(0) : (useTruck ? createTruck3D(1) : createCar3D(i, false)));
        veh.group.position.set(pose.x, pose.y, pose.z);
        veh.group.rotation.y = pose.rotY;
        veh.group.rotation.x = pose.slope;
        streetGroup.add(veh.group);
        if (state.cullableTrees) state.cullableTrees.push(veh.group);
        state.cars.push({
          veh,
          laneIdx,
          s,
          x: pose.x,
          z: pose.z,
          rotY: pose.rotY,
          dir,
          speed: (dir > 0 ? 8.0 : 6.0) * cfg.carSpeedMult * (0.9 + (i % 3) * 0.1)
        });
      }

      const plaza = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 18),
        new THREE.MeshStandardMaterial({
          map: getProceduralTexture('pavement', 4, 3),
          roughness: 0.82,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        })
      );
      plaza.rotation.x = -Math.PI / 2;
      plaza.position.set(0, finishY + 0.18, finishZ - 4.9);
      plaza.receiveShadow = true;
      streetGroup.add(plaza);

      const carpetMat = makeMat(0xdc2626, 0.78, 0.05);
      carpetMat.polygonOffset = true;
      carpetMat.polygonOffsetFactor = -3;
      const carpet = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 10.0), carpetMat);
      carpet.rotation.x = -Math.PI / 2;
      carpet.position.set(0, finishY + 0.23, finishZ + 0.3);
      carpet.receiveShadow = true;
      streetGroup.add(carpet);

      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -2 });
      [-1.2, -0.4, 0.4, 1.2].forEach(sx => {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 2.2), stripeMat);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(sx, finishY + 0.08, finishZ + 9.8);
        streetGroup.add(stripe);
      });

      const brickMat = new THREE.MeshStandardMaterial({ map: getProceduralTexture('brick', 4, 2), roughness: 0.85 });
      const schoolTrimMat = makeMat(0xf8fafc, 0.62, 0.05);
      const schoolStoneMat = makeMat(0xcbd5e1, 0.78, 0.05);
      const schoolRoofMat = makeMat(isSnow ? 0xe2e8f0 : 0x1e3a8a, 0.62, 0.08);
      const schoolDarkRoofMat = makeMat(isSnow ? 0xf1f5f9 : 0x1e293b, 0.68, 0.08);
      const schoolGoldMat = makeGlossyMat(0xfacc15, 0.22, 0.75);
      const schoolDoorMat = makeMat(0x1d4ed8, 0.55, 0.1);
      const schoolWinMat = makeGlossyMat(0x93c5fd, 0.14, 0.55);
      const schoolWarmWinMat = makeGlossyMat(0xfef08a, 0.18, 0.35);

      const schoolGrp = new THREE.Group();
      schoolGrp.position.set(0, finishY + 0.18, finishZ - 9.2);

      // ---- GRAND MAIN SCHOOL HALL ----
      const mainBase = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.75, 8.0), schoolStoneMat);
      mainBase.position.y = 0.375;
      const mainHall = new THREE.Mesh(new THREE.BoxGeometry(18, 7.0, 7.6), brickMat);
      mainHall.position.y = 3.85; mainHall.castShadow = true; mainHall.receiveShadow = true;
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(18.7, 0.38, 8.2), schoolTrimMat);
      cornice.position.y = 7.36;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.62, 8.4), schoolDarkRoofMat);
      roof.position.y = 7.82;
      // Crisp white corner pilasters on main hall
      [-8.95, 8.95].forEach(px => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.0, 7.85), schoolTrimMat);
        pil.position.set(px, 3.85, 0);
        schoolGrp.add(pil);
      });

      // ---- DETAILED CLOCK TOWER & SPIRE ----
      const towerBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 4.4), schoolTrimMat);
      towerBase.position.set(0, 8.25, 0.4);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.6, 4.0), brickMat);
      tower.position.set(0, 10.25, 0.4); tower.castShadow = true;
      const towerTrim = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.32, 4.35), schoolTrimMat);
      towerTrim.position.set(0, 12.15, 0.4);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(3.1, 3.2, 4), schoolRoofMat);
      spire.rotation.y = Math.PI / 4; spire.position.set(0, 13.85, 0.4);
      const spireFinial = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), schoolGoldMat);
      spireFinial.position.set(0, 15.55, 0.4);

      // 3D golden-rimmed clock + hands
      const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.26, 0.24, 24), schoolGoldMat);
      clockRim.rotation.x = Math.PI / 2;
      clockRim.position.set(0, 10.25, 2.48);
      const clockFace = new THREE.Mesh(new THREE.CircleGeometry(1.10, 24), makeMat(0xffffff, 0.3, 0.05));
      clockFace.position.set(0, 10.25, 2.62);
      const hand1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.74, 0.08), makeMat(0x0f172a, 0.5, 0.1));
      hand1.position.set(0, 10.52, 2.69);
      const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.08), makeMat(0x0f172a, 0.5, 0.1));
      hand2.position.set(0.23, 10.25, 2.69);

      // ---- GRAND FRONT ENTRANCE PORTICO, COLUMNS, STEPS & DOUBLE DOORS ----
      const porticoSteps = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.42, 2.1), schoolStoneMat);
      porticoSteps.position.set(0, 0.21, 4.65);
      const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.36, 2.2), schoolTrimMat);
      porticoRoof.position.set(0, 4.18, 4.65);
      const pediment = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.35, 3), schoolRoofMat);
      pediment.rotation.y = Math.PI / 6;
      pediment.scale.set(1.25, 1.0, 0.35);
      pediment.position.set(0, 4.95, 4.65);
      [-2.85, -1.65, 1.65, 2.85].forEach(cx => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 3.75, 12), schoolTrimMat);
        col.position.set(cx, 2.25, 5.45);
        col.castShadow = true;
        schoolGrp.add(col);
      });
      const doorway = new THREE.Mesh(new THREE.BoxGeometry(3.1, 3.35, 0.35), schoolTrimMat);
      doorway.position.set(0, 1.95, 3.82);
      [-0.72, 0.72].forEach(dx => {
        const dLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.32, 3.05, 0.40), schoolDoorMat);
        dLeaf.position.set(dx, 1.85, 3.86);
        const dGlass = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.15, 0.44), schoolWinMat);
        dGlass.position.set(dx, 2.48, 3.87);
        const dHandle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.12), schoolGoldMat);
        dHandle.position.set(dx * 0.22, 1.72, 4.10);
        schoolGrp.add(dLeaf, dGlass, dHandle);
      });

      // 3D signboard frame + proud sign face (completely eliminates school sign flashing!)
      const signBack = new THREE.Mesh(new THREE.BoxGeometry(7.65, 1.95, 0.30), makeMat(0x1e3a8a, 0.55, 0.15));
      signBack.position.set(0, 5.95, 3.94);
      const signBorder = new THREE.Mesh(new THREE.BoxGeometry(7.90, 2.18, 0.24), schoolGoldMat);
      signBorder.position.set(0, 5.95, 3.90);
      const signMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 1.7),
        new THREE.MeshBasicMaterial({
          map: getProceduralTexture('school_sign', 1, 1),
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4
        })
      );
      signMesh.position.set(0, 5.95, 4.13);

      // Helper for crisp multi-pane framed school windows with white sills & stone lintels (and optional waving kids inside!)
      const schoolGlassSheenMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.24, depthWrite: false });
      const schoolClassroomMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
      const waverWindowSpecs = [];
      const addSchoolWindow = (wx, wy, wz, warm = false, wWidth = 1.65, wHeight = 1.65, hasWaver = false) => {
        const wg = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(wWidth + 0.22, wHeight + 0.22, 0.18), schoolTrimMat);
        if (hasWaver) {
          // Warm lit classroom backing + translucent glass sheen + proud mullions in front so the child waves from INSIDE!
          const back = new THREE.Mesh(new THREE.PlaneGeometry(wWidth, wHeight), schoolClassroomMat);
          back.position.z = 0.06;
          const glass = new THREE.Mesh(new THREE.PlaneGeometry(wWidth, wHeight), schoolGlassSheenMat);
          glass.position.z = 0.18;
          const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.10, wHeight + 0.04, 0.08), schoolTrimMat);
          vBar.position.z = 0.20;
          const hBar = new THREE.Mesh(new THREE.BoxGeometry(wWidth + 0.04, 0.10, 0.08), schoolTrimMat);
          hBar.position.z = 0.20;
          wg.add(frame, back, glass, vBar, hBar);
          waverWindowSpecs.push({ wx, wy, wz, wWidth, wHeight });
        } else {
          const pane = new THREE.Mesh(new THREE.BoxGeometry(wWidth, wHeight, 0.22), warm ? schoolWarmWinMat : schoolWinMat);
          const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.10, wHeight + 0.04, 0.26), schoolTrimMat);
          const hBar = new THREE.Mesh(new THREE.BoxGeometry(wWidth + 0.04, 0.10, 0.26), schoolTrimMat);
          wg.add(frame, pane, vBar, hBar);
        }
        const sill = new THREE.Mesh(new THREE.BoxGeometry(wWidth + 0.42, 0.16, 0.34), schoolStoneMat);
        sill.position.y = -wHeight * 0.5 - 0.14;
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(wWidth + 0.42, 0.20, 0.30), schoolStoneMat);
        lintel.position.y = wHeight * 0.5 + 0.15;
        wg.add(sill, lintel);
        wg.position.set(wx, wy, wz);
        schoolGrp.add(wg);
      };

      [-6.8, -4.4, 4.4, 6.8].forEach((wx, idx) => {
        addSchoolWindow(wx, 2.35, 3.84, idx % 2 === 0, 1.65, 1.65, idx === 0 || idx === 1 || idx === 2);
        addSchoolWindow(wx, 5.15, 3.84, idx % 2 === 1, 1.65, 1.65, idx === 0 || idx === 2 || idx === 3);
      });

      // ---- GRAND EXTENDED RIGHT-SIDE SCHOOL WING (2-Story Classroom & Gym Wing!) ----
      const rightWingX = 16.8;
      const rightWingZ = 1.1;
      const rwBase = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.75, 9.2), schoolStoneMat);
      rwBase.position.set(rightWingX, 0.375, rightWingZ);
      const rwBody = new THREE.Mesh(new THREE.BoxGeometry(16.2, 6.2, 8.8), brickMat);
      rwBody.position.set(rightWingX, 3.45, rightWingZ);
      rwBody.castShadow = true; rwBody.receiveShadow = true;
      const rwCornice = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.36, 9.3), schoolTrimMat);
      rwCornice.position.set(rightWingX, 6.62, rightWingZ);
      // Pitched hipped roof over the expanded right wing + rooftop skylight!
      const rwRoof = new THREE.Mesh(new THREE.BoxGeometry(16.9, 0.55, 9.4), schoolDarkRoofMat);
      rwRoof.position.set(rightWingX, 7.05, rightWingZ);
      const rwPitch = new THREE.Mesh(new THREE.ConeGeometry(8.8, 2.6, 4), schoolRoofMat);
      rwPitch.rotation.y = Math.PI / 4;
      rwPitch.scale.set(1.38, 1.0, 0.74);
      rwPitch.position.set(rightWingX, 8.55, rightWingZ);
      const rwSkylight = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 1.8), schoolWinMat);
      rwSkylight.position.set(rightWingX, 9.45, rightWingZ);
      const rwChimney = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.8, 1.1), brickMat);
      rwChimney.position.set(rightWingX + 5.6, 8.3, rightWingZ - 2.2);
      const rwChimCap = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.22, 1.32), schoolTrimMat);
      rwChimCap.position.set(rightWingX + 5.6, 9.76, rightWingZ - 2.2);
      // White corner pilaster on far-right edge
      const rwPil = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 9.0), schoolTrimMat);
      rwPil.position.set(rightWingX + 8.05, 3.45, rightWingZ);

      // 5 bays of crisp multi-pane windows across both floors of the extended right wing!
      [10.8, 13.6, 16.8, 20.0, 22.8].forEach((wx, idx) => {
        if (idx === 2) {
          // Side campus entrance door with canopy in the center of the right wing
          const sideDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.85, 0.30), schoolTrimMat);
          sideDoorFrame.position.set(wx, 1.75, rightWingZ + 4.42);
          const sideDoor = new THREE.Mesh(new THREE.BoxGeometry(1.95, 2.55, 0.36), schoolDoorMat);
          sideDoor.position.set(wx, 1.65, rightWingZ + 4.46);
          const sideAwning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.26, 1.35), schoolRoofMat);
          sideAwning.position.set(wx, 3.32, rightWingZ + 4.95);
          sideAwning.rotation.x = 0.18;
          schoolGrp.add(sideDoorFrame, sideDoor, sideAwning);
        } else {
          addSchoolWindow(wx, 2.20, rightWingZ + 4.44, idx % 2 === 1, 1.55, 1.55, idx === 0);
        }
        addSchoolWindow(wx, 4.85, rightWingZ + 4.44, idx % 2 === 0, 1.55, 1.55, idx === 1);
      });

      // Trimmed green hedges & bright flower planters along the right wing front!
      [11.8, 21.8].forEach(hx => {
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.95, 1.05), makeMat(0x16a34a, 0.82, 0.02));
        hedge.position.set(hx, 0.48, rightWingZ + 5.15);
        schoolGrp.add(hedge);
      });

      // Tall silver flagpole with waving blue & gold school flag on the right front lawn!
      const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 9.2, 10), makeGlossyMat(0xe2e8f0, 0.2, 0.85));
      flagPole.position.set(8.6, 4.6, 7.6);
      const poleBall = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8), schoolGoldMat);
      poleBall.position.set(8.6, 9.3, 7.6);
      const schoolFlag = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.15, 0.06), schoolDoorMat);
      schoolFlag.position.set(9.7, 8.45, 7.6);
      const flagStripe = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.28, 0.08), schoolGoldMat);
      flagStripe.position.set(9.7, 8.45, 7.6);

      schoolGrp.add(
        mainBase, mainHall, cornice, roof,
        towerBase, tower, towerTrim, spire, spireFinial,
        clockRim, clockFace, hand1, hand2,
        porticoSteps, porticoRoof, pediment, doorway,
        signBorder, signBack, signMesh,
        rwBase, rwBody, rwCornice, rwRoof, rwPitch, rwSkylight, rwChimney, rwChimCap, rwPil,
        flagPole, poleBall, schoolFlag, flagStripe
      );
      if (state.conceptA) {
        // Concept A School details: festive triangular bunting flags from the clocktower & brick entrance gate pillars!
        const buntingCols = [0xfacc15, 0x38bdf8, 0xef4444, 0xf97316, 0x22c55e];
        [-1, 1].forEach(side => {
          for (let bf = 0; bf < 7; bf++) {
            const u = (bf + 0.5) / 7;
            const bx = side * (2.1 + u * 6.8);
            const by = 9.0 - Math.sin(u * Math.PI) * 1.15 - u * 1.2;
            const flag = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.62, 3), makeMat(buntingCols[bf % buntingCols.length], 0.5));
            flag.rotation.z = Math.PI;
            flag.position.set(bx, by, 4.25);
            schoolGrp.add(flag);
          }
        });
      }
      mergeStaticGroupByMaterial(schoolGrp);
      streetGroup.add(schoolGrp);

      // ---- CUTE ANIMATED CHILDREN WAVING FROM INSIDE SUNNYVALE SCHOOL WINDOWS! ----
      const waverSkins = [0xfcd5b5, 0x8d5524, 0xf5cba7, 0xc68642, 0xfde2c8, 0x6f4228];
      const waverHairs = [0x3b2314, 0x1e1b18, 0xeab308, 0x7c2d12, 0x5c3a21, 0x0f172a];
      const waverShirts = [0xef4444, 0x3b82f6, 0x22c55e, 0xa855f7, 0xf97316, 0xec4899, 0x06b6d4, 0xeab308];
      const waverEyeMat = makeMat(0x0f172a, 0.4, 0.05);
      waverWindowSpecs.forEach((ws, idx) => {
        const wGrp = new THREE.Group();
        const skinMat = makeMat(waverSkins[idx % waverSkins.length], 0.72, 0.02);
        const hairMat = makeMat(waverHairs[idx % waverHairs.length], 0.78, 0.02);
        const shirtMat = makeMat(waverShirts[idx % waverShirts.length], 0.72, 0.02);

        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.25, 0.50, 10), shirtMat);
        torso.position.set(0, -0.44, 0);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 10), skinMat);
        head.position.set(0, -0.02, 0.02);
        const hair = new THREE.Mesh(new THREE.SphereGeometry(0.245, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
        hair.position.set(0, 0.02, 0.01);
        const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), waverEyeMat);
        eyeL.position.set(-0.075, -0.01, 0.22);
        const eyeR = eyeL.clone();
        eyeR.position.x = 0.075;

        // Raised waving arm pivoted at the shoulder
        const armSide = idx % 2 === 0 ? 1 : -1;
        const armPivot = new THREE.Group();
        armPivot.position.set(armSide * 0.22, -0.26, 0.04);
        const armMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.40, 8), shirtMat);
        armMesh.position.y = 0.18;
        const handMesh = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), skinMat);
        handMesh.position.y = 0.40;
        armPivot.add(armMesh, handMesh);

        wGrp.add(torso, head, hair, eyeL, eyeR, armPivot);
        // Flatten Z slightly so the child sits neatly inside the window recess behind the mullions & glass!
        wGrp.scale.set(1.0, 1.0, 0.36);
        wGrp.position.set(
          schoolGrp.position.x + ws.wx + (armSide > 0 ? -0.14 : 0.14),
          schoolGrp.position.y + ws.wy - 0.04,
          schoolGrp.position.z + ws.wz + 0.11
        );
        streetGroup.add(wGrp);
        state.windowWavers.push({ group: wGrp, armPivot, head, armSide, baseY: wGrp.position.y, phase: idx * 1.15 });
      });

      // ---- SCHOOL BUS CARPARK TO THE LEFT OF SUNNYVALE SCHOOL (with parked yellow school buses!) ----
      const carparkGrp = new THREE.Group();
      carparkGrp.position.set(-18.5, finishY + 0.14, finishZ - 4.5);
      const lotAsphalt = new THREE.Mesh(
        new THREE.PlaneGeometry(14.5, 19.0),
        new THREE.MeshStandardMaterial({
          color: 0x334155,
          roughness: 0.88,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2
        })
      );
      lotAsphalt.rotation.x = -Math.PI / 2;
      lotAsphalt.receiveShadow = true;
      carparkGrp.add(lotAsphalt);

      const bayLineMat = new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3
      });
      [-5.4, -1.8, 1.8, 5.4].forEach(lx => {
        const line = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 7.6), bayLineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(lx, 0.02, -3.2);
        carparkGrp.add(line);
      });
      // Park 3 big yellow school buses neatly in the carpark bays!
      [-3.6, 0.0, 3.6].forEach((bx, bIdx) => {
        const parkedBus = createTruck3D(0);
        parkedBus.group.position.set(bx, 0.02, -3.2 + (bIdx === 1 ? 0.35 : 0));
        parkedBus.group.rotation.y = Math.PI; // Facing out toward the road
        carparkGrp.add(parkedBus.group);
      });
      streetGroup.add(carparkGrp);

      const star = createUprightGoldStar();
      star.position.set(0, finishY + 2.45, finishZ + 0.6);
      streetGroup.add(star);
      state.schoolStar = star;

      // The other 3 characters (everyone except the chosen player!) wait at Sunnyvale School to celebrate!
      const otherChars = getOtherCharacters();
      const friendPositions = [
        { x: -3.5, z: finishZ + 1.4, rot: 0.48 },
        { x: -2.1, z: finishZ + 0.1, rot: 0.30 },
        { x: 2.8,  z: finishZ + 1.0, rot: -0.42 }
      ];
      otherChars.forEach((ch, idx) => {
        const fp = friendPositions[idx] || friendPositions[0];
        const f = createStudentCharacter(false, true, ch.hair, ch.bagColor, ch.bikeAccent, null, ch.skinColor);
        f.shirtMat.color.setHex(ch.shirtColor);
        if (f.pantsMat) f.pantsMat.color.setHex(ch.pantsColor);
        f.group.position.set(fp.x, finishY + 0.23, fp.z);
        f.group.rotation.y = fp.rot;
        streetGroup.add(f.group);
        const friendEntry = { char: f, baseY: finishY + 0.23, phase: idx * 1.4, glbMixer: null };
        state.schoolFriends.push(friendEntry);
        attachRecoloredBoyGlb(f.group, {
          modelName: ch.id,
          hoodieHex: null,
          animName: 'cheer',
          height: 1.68,
          phase: idx * 1.4,
          onMixer: m => { friendEntry.glbMixer = m; }
        });
      });

      const rigGroup = new THREE.Group();
      const bikeSpec = getEquippedBike();
      const bike = createBicycle3D(bikeSpec);
      const eqBag = getEquippedBag();
      const selChar = getSelectedCharacter();
      const rider = createStudentCharacter(true, true, selChar.hair || getEquippedHair(), eqBag.color, eqBag.accent, getEquippedHelmet(), selChar.skinColor);
      rider.shirtMat.color.setHex(selChar.shirtColor);
      if (rider.pantsMat) rider.pantsMat.color.setHex(selChar.pantsColor);
      poseRiderOnBike(rider, bikeSpec);
      const backpackPup = createBackpackPuppy3D(isSnow);
      rider.backpack.add(backpackPup.group);
      upgradeBikeBackpackAndPuppy(rider, backpackPup, eqBag, isSnow, false);
      rigGroup.add(bike.group, rider.group);
      streetGroup.add(rigGroup);
      state.bikeRig = { group: rigGroup, bike, rider, backpackPup };
      state.bikeShadow = null;

      state.bikeLane = 2;
      state.bikeX = LANES[2];
      state.bikeY = 0;
      state.bikeZ = 4;
      state.bikeVelY = 0;
      state.bikeSpeed = 9.4;
      state.fromRampJump = false;
      state.landingGraceTimer = 0;
      state.roofBounceWindow = 0;
      state.roofBounceCooldown = 0;
      state.stunTimer = 0;
      state.invulnTimer = 0;
      state.slowTimer = 0;
      state.pedalBoostTimer = 0;
    }

    // =========================================================================
    // 6B. EPIC 1260m FLICKER-FREE MOUNTAIN TRACK WORLD (3x Longer Downhill!)
    // =========================================================================
    function buildMountainWorld(cfg) {
      clearGroup(streetGroup);
      state.cars = [];
      state.prams = [];
      state.snowmen = [];
      state.ramps = [];
      state.fallenLogs = [];
      state.trailBear = null;
      state.puddles = [];
      state.trailTrees = [];
      state.cullableTrees = [];
      state.fallenLogs = [];
      state.trailBear = null;
      state.canyonBirds = [];
      state.jungleBoulders = [];
      state.jungleMonkeys = [];
      state.junglePanthers = [];
      state.jungleSnakes = [];
      state.jungleElephants = [];
      state.jungleTigers = [];
      state.jungleGorilla = null;
      state.jungleCrocs = [];
      state.riverRipples = [];
      state.riverCurve = null;
      state.fishermanBobber = null;
      state.crossRiverMat = null;
      state.hikers = [];
      state.aiRacers = [];
      state.podiumScene = null;
      state.dogWalker = null;
      state.schoolStar = null;
      state.schoolFriends = [];
      state.windowWavers = [];

      const isRace = !!cfg.isMountainRace;
      const isCanyon = !!cfg.isCanyon;
      const isJungle = !!cfg.isJungle;
      const activeLanes = isRace ? RACE_LANES : LANES;
      const laneCount = activeLanes.length;
      const halfW = isRace ? 9.1 : 6.1;

      const zStart = 24;
      const finishZ = -cfg.routeLength;
      const zEnd = -(cfg.routeLength + 64);
      const totalLen = zStart - zEnd;
      const trailSegs = Math.ceil(totalLen / 3.0);

      // Central packed dirt trail (rich painted earth & gravel, split at the sheer canyon cliff drop for Grand Canyon Race!)
      const dirtTex = getProceduralTexture('dirt_trail', isRace ? 2 : 1, Math.ceil(totalLen / 14));
      dirtTex.anisotropy = 8;
      const dirtTrailMat = new THREE.MeshStandardMaterial({
        map: dirtTex,
        color: isCanyon ? 0xe08a3c : 0xffffff,
        roughness: 0.90
      });
      // Lush painted meadow grass (same high-res lawn-grass.jpg as house & street!) for alpine mountain banks!
      const alpineGrassTex = (() => {
        const t = new THREE.TextureLoader().load('./art/lawn-grass.jpg');
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(16, Math.ceil(totalLen / 10));
        t.anisotropy = 8;
        t.encoding = THREE.sRGBEncoding;
        return t;
      })();
      const alpineBankMat = new THREE.MeshStandardMaterial({
        map: alpineGrassTex,
        color: isCanyon ? 0xb45309 : 0xe8f5e0,
        roughness: 0.92
      });

      if (isCanyon) {
        // Upper Texas desert plateau (zStart -> -419), lower canyon pre-river (-490 -> -880), & post-river (-906 -> zEnd)
        const upperSegs = Math.ceil((zStart - (-419)) / 3.0);
        const lowerPreSegs = Math.ceil((-490 - (-880)) / 3.0);
        const lowerPostSegs = Math.ceil((-906 - zEnd) / 3.0);
        streetGroup.add(buildHillRibbon(halfW * 2, zStart, -419, 0.0, dirtTrailMat, 0, upperSegs));
        streetGroup.add(buildHillRibbon(halfW * 2, -490, -880, 0.0, dirtTrailMat, 0, lowerPreSegs));
        streetGroup.add(buildHillRibbon(halfW * 2, -906, zEnd, 0.0, dirtTrailMat, 0, lowerPostSegs));

        // Upper section: pure sandy Texas desert plains on both sides (ZERO green grass!)
        const texasDesertMat = new THREE.MeshStandardMaterial({
          map: getProceduralTexture('texas_sand', 10, Math.ceil((zStart - (-419)) / 16)),
          roughness: 0.96
        });
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 130, 3.5, zStart, -419, upperSegs, texasDesertMat));
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 130, 3.5, zStart, -419, upperSegs, texasDesertMat));

        // Lower section: wide red-rock canyon floor extending smoothly out to the distant background canyon walls!
        const canyonFloorMat = new THREE.MeshStandardMaterial({
          map: getProceduralTexture('canyon_rock', 10, Math.ceil((-490 - zEnd) / 16)),
          roughness: 0.94
        });
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 120, 12.0, -490, -880, lowerPreSegs, canyonFloorMat));
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 120, 12.0, -490, -880, lowerPreSegs, canyonFloorMat));
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 120, 10.0, -906, zEnd, lowerPostSegs, canyonFloorMat));
        // On the right side past the river, keep pure sandy Texas desert ground around the river!
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 8.0, 0.15, -906, zEnd, lowerPostSegs, texasDesertMat));
        streetGroup.add(buildMountainBankRibbon( 1,  42.0, 110, 11.0, -906, zEnd, lowerPostSegs, texasDesertMat));

        // Realistic distant Grand Canyon terraced cliffs with horizontal sedimentary strata, talus slopes & vertical buttresses!
        const strataTex = getProceduralTexture('canyon_strata', 2, 2);
        const cliffBaseMat = new THREE.MeshStandardMaterial({ map: strataTex, color: 0xf4d2b0, roughness: 0.92, metalness: 0.02 });
        const cliffMidMat = new THREE.MeshStandardMaterial({ map: strataTex, color: 0xe3a87c, roughness: 0.93, metalness: 0.02 });
        const cliffDeepMat = new THREE.MeshStandardMaterial({ map: strataTex, color: 0xc97b55, roughness: 0.94, metalness: 0.02 });
        const talusMat = new THREE.MeshStandardMaterial({ map: getProceduralTexture('canyon_rock', 3, 2), color: 0xc98b5b, roughness: 0.96 });

        for (let cz = -485; cz >= finishZ - 60; cz -= 34) {
          // Wide natural gorge gap between the canyon walls for the crossing blue river (-858 to -928)!
          if (cz <= -858 && cz >= -928) continue;
          const cy = getRoadHeight(cz);
          const seed = Math.abs(Math.floor(cz));
          [-1, 1].forEach((side, sIdx) => {
            const wallGrp = new THREE.Group();
            // Push walls far out as majestic background scenery (55m–74m from track center!)
            const wallDist = halfW + 46.0 + ((seed + sIdx * 5) % 5) * 4.5;
            const totalH = 56 + ((seed + sIdx * 7) % 28);

            // 1. Sloping rocky talus rubble fan at the base of the cliff (like real Grand Canyon!)
            const talus = new THREE.Mesh(new THREE.CylinderGeometry(10, 24, 18, 6), talusMat);
            talus.scale.set(1.1, 1.0, 1.6);
            talus.position.set(-side * 8, 6.0, 0);
            wallGrp.add(talus);

            // 2. Three terraced horizontal sedimentary cliff tiers stepping back as they rise
            const tierSpecs = [
              { h: totalH * 0.34, w: 18, d: 38, xOff: 0,           mat: cliffBaseMat },
              { h: totalH * 0.34, w: 20, d: 36, xOff: side * 7.5,  mat: cliffMidMat  },
              { h: totalH * 0.32, w: 22, d: 35, xOff: side * 15.5, mat: cliffDeepMat }
            ];
            let curY = 2.0;
            tierSpecs.forEach((ts, ti) => {
              const tier = new THREE.Mesh(new THREE.BoxGeometry(ts.w, ts.h + 1.2, ts.d), ts.mat);
              tier.position.set(ts.xOff, curY + ts.h * 0.5, 0);
              wallGrp.add(tier);

              // Protruding vertical sandstone buttresses / ribs jutting forward from each cliff tier
              for (let bi = 0; bi < 3; bi++) {
                const bW = 5.5 + ((seed + bi + ti) % 4) * 1.4;
                const bD = 7.5 + ((seed + bi * 3) % 5) * 1.6;
                const bH = ts.h * (0.85 + ((seed + bi) % 3) * 0.14);
                const buttress = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, bD), ts.mat);
                buttress.position.set(
                  ts.xOff - side * (ts.w * 0.45 + bW * 0.25),
                  curY + bH * 0.5,
                  -12 + bi * 12 + ((seed + ti) % 4) - 2
                );
                wallGrp.add(buttress);
              }
              curY += ts.h;
            });

            // 3. Weathered stepped sandstone rim caps & solid outer canyon plateau backing so there is ZERO gap behind the walls!
            for (let ri = 0; ri < 4; ri++) {
              const capH = 4 + ((seed + ri * 5) % 9);
              const capW = 9 + ((seed + ri * 3) % 6);
              const capD = 8 + ((seed + ri * 4) % 7);
              const rimCap = new THREE.Mesh(new THREE.BoxGeometry(capW, capH, capD), cliffDeepMat);
              rimCap.position.set(
                side * (12 + ((ri + seed) % 3) * 3.5),
                curY + capH * 0.38,
                -13 + ri * 8.5
              );
              rimCap.rotation.y = ((seed + ri) % 5 - 2) * 0.12;
              wallGrp.add(rimCap);
            }
            // Wide solid outer plateau extending far out to the horizon behind the canyon cliffs (no sky gaps!)
            const outerPlateau = new THREE.Mesh(new THREE.BoxGeometry(120, totalH + 14, 38), cliffDeepMat);
            outerPlateau.position.set(side * 82, (totalH + 14) * 0.5 - 6.0, 0);
            wallGrp.add(outerPlateau);

            wallGrp.position.set(side * wallDist, cy, cz);
            streetGroup.add(wallGrp);
            if (state.cullableTrees) state.cullableTrees.push(wallGrp);
          });
        }

        // Smooth, natural CURVED BLUE RIVER crossing the track (-893) and sweeping gracefully around the right bend past the finish!
        const riverCenterZ = -893;
        const riverY = getRoadHeight(riverCenterZ);
        const waterY = riverY - 1.45;
        const riverCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-165, waterY, -893),
          new THREE.Vector3(-75,  waterY, -893),
          new THREE.Vector3(-14,  waterY, -893),
          new THREE.Vector3(10,   waterY, -893),
          new THREE.Vector3(24,   waterY, -897),
          new THREE.Vector3(33,   waterY, -912),
          new THREE.Vector3(34,   waterY, -942),
          new THREE.Vector3(28,   waterY, -1005),
          new THREE.Vector3(35,   waterY, -1075),
          new THREE.Vector3(29,   waterY, -1155),
          new THREE.Vector3(34,   waterY, -1235),
          new THREE.Vector3(30,   waterY, -1315),
          new THREE.Vector3(33,   waterY, -1385)
        ]);
        state.riverCurve = riverCurve;

        function buildCurvedRibbon(curve, segs, leftOffset, rightOffset, yLeft, yRight, mat, uvRepeatU = 22) {
          const geo = new THREE.BufferGeometry();
          const verts = [];
          const uvs = [];
          const indices = [];
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const pt = curve.getPointAt(u);
            const tan = curve.getTangentAt(u).normalize();
            // Right-hand perpendicular in XZ plane
            const nx = -tan.z;
            const nz = tan.x;
            verts.push(pt.x + nx * leftOffset,  pt.y + yLeft,  pt.z + nz * leftOffset);
            verts.push(pt.x + nx * rightOffset, pt.y + yRight, pt.z + nz * rightOffset);
            uvs.push(u * uvRepeatU, 0);
            uvs.push(u * uvRepeatU, 1);
            if (i < segs) {
              const b = i * 2;
              indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
            }
          }
          geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
          geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
          geo.setIndex(indices);
          geo.computeVertexNormals();
          return new THREE.Mesh(geo, mat);
        }

        const crossRiverTex = getProceduralTexture('flowing_river', 1, 1);
        crossRiverTex.wrapS = THREE.RepeatWrapping;
        crossRiverTex.wrapT = THREE.RepeatWrapping;
        const crossRiverMat = new THREE.MeshStandardMaterial({
          map: crossRiverTex,
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.34,
          roughness: 0.12,
          metalness: 0.2,
          transparent: true,
          opacity: 0.96,
          side: THREE.DoubleSide
        });
        state.crossRiverMat = crossRiverMat;

        const riverSegs = 120;
        const riverMesh = buildCurvedRibbon(riverCurve, riverSegs, -13.0, 13.0, 0, 0, crossRiverMat, 26);
        streetGroup.add(riverMesh);

        // Soft sloped sandy desert curved riverbanks (flush with terrain, no white edge seams!)
        const softBankMat = new THREE.MeshStandardMaterial({
          map: getProceduralTexture('texas_sand', 4, 2),
          roughness: 0.95,
          polygonOffset: true,
          polygonOffsetFactor: 2,
          polygonOffsetUnits: 2,
          side: THREE.DoubleSide
        });
        const leftCurvedBank = buildCurvedRibbon(riverCurve, riverSegs, -22.0, -12.6, 1.42, -0.35, softBankMat, 22);
        const rightCurvedBank = buildCurvedRibbon(riverCurve, riverSegs, 12.6, 22.0, -0.35, 1.42, softBankMat, 22);
        streetGroup.add(leftCurvedBank, rightCurvedBank);

        // Subtle sky-blue flow ripples inside the center of the blue river (no harsh white curvy edge line!)
        const rippleMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.52 });
        function createFlowChevron(len) {
          const rGrp = new THREE.Group();
          const bar = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.42), rippleMat);
          bar.rotation.x = -Math.PI / 2;
          const head1 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), rippleMat);
          head1.rotation.set(-Math.PI / 2, 0, -0.45);
          head1.position.set(len * 0.46, 0.01, -0.25);
          const head2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), rippleMat);
          head2.rotation.set(-Math.PI / 2, 0, 0.45);
          head2.position.set(len * 0.46, 0.01, 0.25);
          rGrp.add(bar, head1, head2);
          return rGrp;
        }
        for (let ri = 0; ri < 24; ri++) {
          const rGrp = createFlowChevron(3.4 + (ri % 3) * 1.1);
          const uStart = ri / 24;
          const lateral = ((ri % 5) - 2) * 2.4;
          streetGroup.add(rGrp);
          state.riverRipples.push({
            group: rGrp,
            u: uStart,
            lateral,
            speed: 0.022 + (ri % 4) * 0.004
          });
        }

        // Desert cacti & sandstone boulders along the RIGHT sandy riverbank (z = -885 -> finishZ - 40)
        const desertBankRockMat = makeMat(0xa85520, 0.92, 0.04);
        for (let gz = -885; gz >= finishZ - 40; gz -= 15) {
          const seed = Math.abs(Math.floor(gz));
          const riverXApprox = 31 + Math.sin(gz * 0.018) * 3.2;
          // Inner right bank (between track & river): desert cacti & small rocks
          if (gz < -915) {
            const innerX = halfW + 2.6 + (seed % 3) * 1.0;
            const innerProp = seed % 2 === 0 ? createCactus3D(seed + 1) : createDesertRock3D(seed + 2, desertBankRockMat);
            innerProp.scale.setScalar(0.95 + (seed % 3) * 0.18);
            innerProp.position.set(innerX, 0, gz);
            streetGroup.add(innerProp);
          }
          // Outer right bank (far side of the river!): desert cacti & boulders
          const outerX = riverXApprox + 14.5 + (seed % 4) * 2.2;
          const outerProp = seed % 3 !== 0 ? createCactus3D(seed + 5) : createDesertRock3D(seed + 7, desertBankRockMat);
          outerProp.scale.setScalar(1.1 + (seed % 3) * 0.22);
          outerProp.position.set(outerX, 0.2, gz - 4);
          streetGroup.add(outerProp);
        }

        // Someone FISHING on the grassy right riverbank! (Sitting on camp stool with sun hat, rod, line & bobber!)
        const fisherGrp = new THREE.Group();
        const fz = -955;
        const fx = 16.5;
        fisherGrp.position.set(fx, 0, fz);
        fisherGrp.rotation.y = Math.PI / 2; // Facing +X toward the blue river!

        const fisherChar = createStudentCharacter(false, false, { style: 'short', color: 0x5a351a }, 0x16a34a);
        fisherChar.shirtMat.color.setHex(0x15803d); // Olive fishing vest/shirt
        fisherChar.pantsMat.color.setHex(0x92400e); // Khaki trousers
        fisherChar.backpack.visible = false;
        // Seated pose on camp stool
        fisherChar.group.position.set(0, 0.18, 0);
        fisherChar.legL.rotation.x = -1.3;
        fisherChar.legR.rotation.x = -1.3;
        fisherChar.armR.rotation.x = -1.1;
        fisherChar.armL.rotation.x = -0.7;

        // Wide-brim straw sun hat!
        const hatMat = makeStylizedMat(0xeab308, 0.85, 0.02);
        const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.05, 14), hatMat);
        hatBrim.position.set(0, 1.56, 0);
        const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.2, 12), hatMat);
        hatCrown.position.set(0, 1.66, 0);
        const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.05, 12), makeMat(0xdc2626, 0.7));
        hatBand.position.set(0, 1.59, 0);
        fisherChar.group.add(hatBrim, hatCrown, hatBand);

        // Wooden camp stool & blue tackle bucket
        const stoolMat = makeMat(0x78350f, 0.85);
        const stoolTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 10), stoolMat);
        stoolTop.position.set(0, 0.56, -0.06);
        const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.54, 8), stoolMat);
        stoolLeg.position.set(0, 0.27, -0.06);
        const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.38, 12), makeGlossyMat(0x2563eb, 0.35));
        bucket.position.set(-0.68, 0.19, 0.12);

        // Bamboo fishing rod extending out over the blue river!
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.042, 4.4, 8), makeMat(0xca8a04, 0.6));
        rod.rotation.x = 1.05;
        rod.position.set(0.22, 1.95, 1.9);

        // Fishing line dropping from rod tip into the water + bobbing red-and-white bobber!
        const line = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, 0.01, 4.4, 6),
          new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.75 })
        );
        line.position.set(0.22, 0.85, 3.85);
        const bobber = new THREE.Group();
        const bobTop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), makeGlossyMat(0xef4444, 0.2));
        bobTop.position.y = 0.06;
        const bobBot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), makeGlossyMat(0xffffff, 0.2));
        bobBot.position.y = -0.04;
        bobber.add(bobTop, bobBot);
        bobber.position.set(0.22, waterY + 0.08, 3.85);
        state.fishermanBobber = { group: bobber, baseY: waterY + 0.08 };

        fisherGrp.add(fisherChar.group, stoolTop, stoolLeg, bucket, rod, line, bobber);
        fisherGrp.scale.setScalar(1.18);
        streetGroup.add(fisherGrp);

        // Sheer vertical red-rock cliff face expanding all the way across the horizon (280m wide, zero side gaps!)
        const cliffWallMat = new THREE.MeshStandardMaterial({ map: strataTex, color: 0xd99b66, roughness: 0.92 });
        const cliffTopY = getRoadHeight(-419);
        const cliffWall = new THREE.Mesh(new THREE.BoxGeometry(280, 115, 4.0), cliffWallMat);
        cliffWall.position.set(0, cliffTopY - 57.5, -419);
        streetGroup.add(cliffWall);

        // Billowing 3D clouds floating through the chasm drop zone so you plunge right through them!
        const chasmCloudMat = new THREE.MeshStandardMaterial({
          color: 0xfffbeb,
          roughness: 0.92,
          transparent: true,
          opacity: 0.88
        });
        for (let ci = 0; ci < 22; ci++) {
          const cg = new THREE.Group();
          const puffCount = 3 + (ci % 3);
          for (let p = 0; p < puffCount; p++) {
            const rad = 2.6 + ((ci + p) % 3) * 1.1;
            const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), chasmCloudMat);
            puff.scale.set(1.5, 0.65, 1.2);
            puff.position.set((p - 1) * 2.6, (p % 2) * 0.7, ((p + ci) % 3 - 1) * 1.4);
            cg.add(puff);
          }
          const cx = ((ci * 7) % 24) - 12;
          const cy = 112 + (ci % 5) * 11.5;
          const cz = -428 - (ci * 3.6);
          cg.position.set(cx, cy, cz);
          streetGroup.add(cg);
        }

        // Flock of 12 soaring 3D canyon birds gliding underneath you across the chasm!
        const birdBodyMat = makeStylizedMat(0x451a03, 0.75, 0.05);
        const birdWingMat = makeStylizedMat(0x78350f, 0.78, 0.04);
        const birdBeakMat = makeStylizedMat(0xfacc15, 0.5, 0.1);
        for (let bi = 0; bi < 12; bi++) {
          const bg = new THREE.Group();
          const bBody = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 6), birdBodyMat);
          bBody.rotation.x = Math.PI / 2;
          const bBeak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 5), birdBeakMat);
          bBeak.rotation.x = Math.PI / 2;
          bBeak.position.z = 0.52;
          const wingL = new THREE.Group();
          const wMeshL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.38), birdWingMat);
          wMeshL.position.x = -0.58;
          wingL.add(wMeshL);
          const wingR = new THREE.Group();
          const wMeshR = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.38), birdWingMat);
          wMeshR.position.x = 0.58;
          wingR.add(wMeshR);
          bg.add(bBody, bBeak, wingL, wingR);
          bg.scale.setScalar(1.35 + (bi % 3) * 0.25);

          const startX = ((bi * 9) % 28) - 14;
          const birdY = 104 + (bi % 6) * 9.5;
          const birdZ = -428 - (bi * 6.2);
          const dir = bi % 2 === 0 ? 1 : -1;
          bg.position.set(startX, birdY, birdZ);
          bg.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          streetGroup.add(bg);
          state.canyonBirds.push({
            group: bg,
            wingL,
            wingR,
            x: startX,
            y: birdY,
            z: birdZ,
            dir,
            speed: 5.5 + (bi % 4) * 1.4,
            phase: bi * 0.9
          });
        }
      } else if (isJungle) {
        // ---- JUNGLE RACE: DENSE DARK-GREEN RAINFOREST -> TEMPLE RUINS -> CROC LAGOON -> WATERFALL ----
        const preLagoonSegs = Math.ceil((zStart - (-824)) / 3.0);
        const valleySegs = Math.ceil((-852 - zEnd) / 3.0);

        // Rich painted emerald rainforest grass for BOTH the jungle track and flanking banks!
        const jungleTrackTex = new THREE.TextureLoader().load('./art/lawn-grass.jpg');
        jungleTrackTex.wrapS = THREE.RepeatWrapping;
        jungleTrackTex.wrapT = THREE.RepeatWrapping;
        jungleTrackTex.repeat.set(3, Math.ceil(totalLen / 10));
        jungleTrackTex.anisotropy = 8;
        jungleTrackTex.encoding = THREE.sRGBEncoding;
        const jungleBankTex = new THREE.TextureLoader().load('./art/lawn-grass.jpg');
        jungleBankTex.wrapS = THREE.RepeatWrapping;
        jungleBankTex.wrapT = THREE.RepeatWrapping;
        jungleBankTex.repeat.set(14, Math.ceil(totalLen / 10));
        jungleBankTex.anisotropy = 8;
        jungleBankTex.encoding = THREE.sRGBEncoding;

        const jungleTrailMat = new THREE.MeshStandardMaterial({
          map: jungleTrackTex,
          color: 0x86d67a,
          roughness: 0.92
        });
        const jungleFloorMat = new THREE.MeshStandardMaterial({
          map: jungleBankTex,
          color: 0x64b85e,
          roughness: 0.94
        });

        // Continuous lush green jungle grass trail (matching the sides!), splitting only at the Crocodile Lagoon!
        streetGroup.add(buildHillRibbon(halfW * 2, zStart, -824, 0.0, jungleTrailMat, 0, preLagoonSegs));
        streetGroup.add(buildHillRibbon(halfW * 2, -852, zEnd, 0.0, jungleTrailMat, 0, valleySegs));

        // Flanking deep emerald rainforest banks along the entire track
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 115, 22.0, zStart, -824, preLagoonSegs, jungleFloorMat));
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 115, 22.0, zStart, -824, preLagoonSegs, jungleFloorMat));
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 115, 18.0, -852, zEnd, valleySegs, jungleFloorMat));
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 115, 18.0, -852, zEnd, valleySegs, jungleFloorMat));

        // ---- WOODLAND TRAIL STAKES & RED/WHITE RACING TAPE ALONG BOTH TRACK EDGES ----
        const stakeSpacing = 8.0;
        const stakePositions = [];
        for (let sz = zStart - 4; sz >= finishZ; sz -= stakeSpacing) {
          if (sz <= -822 && sz >= -854) continue; // Keep Crocodile Lagoon bridge opening clear
          stakePositions.push(sz);
        }
        const stakeGeo = new THREE.CylinderGeometry(0.06, 0.075, 1.15, 6);
        stakeGeo.translate(0, 0.54, 0);
        const stakeMat = makeStylizedMat(0x78350f, 0.9, 0.02);
        const stakeInst = new THREE.InstancedMesh(stakeGeo, stakeMat, stakePositions.length * 2);
        const sDummy = new THREE.Object3D();
        let sIdxCount = 0;
        const edgeX = halfW + 0.15;
        for (let si = 0; si < stakePositions.length; si++) {
          const sz = stakePositions[si];
          const sy = getRoadHeight(sz);
          [-edgeX, edgeX].forEach(sx => {
            sDummy.position.set(sx, sy - 0.04, sz);
            sDummy.rotation.set(0, 0, (sx < 0 ? 0.04 : -0.04));
            sDummy.scale.set(1, 1, 1);
            sDummy.updateMatrix();
            stakeInst.setMatrixAt(sIdxCount++, sDummy.matrix);
          });
        }
        stakeInst.instanceMatrix.needsUpdate = true;
        streetGroup.add(stakeInst);

        // Continuous red-and-white racing tape ribbons strung along the trail stakes (with natural gentle sag!)
        function buildRacingTapeRibbon(xPos, zA, zB) {
          const segLen = 2.0;
          const segs = Math.max(4, Math.ceil((zA - zB) / segLen));
          const tapeH = 0.15;
          const positions = [];
          const uvs = [];
          const indices = [];
          for (let i = 0; i <= segs; i++) {
            const frac = i / segs;
            const z = zA + (zB - zA) * frac;
            const sag = Math.abs(Math.sin(((zStart - 4 - z) / stakeSpacing) * Math.PI)) * 0.09;
            const yMid = getRoadHeight(z) + 0.86 - sag;
            positions.push(xPos, yMid + tapeH * 0.5, z);
            positions.push(xPos, yMid - tapeH * 0.5, z);
            const u = (zA - z) / 2.2;
            uvs.push(u, 1, u, 0);
            if (i < segs) {
              const b = i * 2;
              indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
            }
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
          geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
          geo.setIndex(indices);
          geo.computeVertexNormals();
          const tapeMat = new THREE.MeshStandardMaterial({
            map: getProceduralTexture('racing_tape', 1, 1),
            roughness: 0.45,
            metalness: 0.04,
            side: THREE.DoubleSide
          });
          return new THREE.Mesh(geo, tapeMat);
        }
        [-edgeX, edgeX].forEach(sx => {
          streetGroup.add(buildRacingTapeRibbon(sx, zStart - 4, -823));
          streetGroup.add(buildRacingTapeRibbon(sx, -853, finishZ));
        });

        const vineMat = makeStylizedMat(0x14532d, 0.88, 0.02);
        const darkTrunkMat = makeStylizedMat(0x451a03, 0.92, 0.02);
        const canopyMats = [
          makeStylizedMat(0x064e3b, 0.88, 0.02),
          makeStylizedMat(0x14532d, 0.88, 0.02),
          makeStylizedMat(0x166534, 0.86, 0.02),
          makeStylizedMat(0x15803d, 0.85, 0.02)
        ];

        // Helper: stylized Darker-Green Tropical Palm Tree
        function createPalmTree3D(seed, tallCanopy = false) {
          const g = new THREE.Group();
          const h = tallCanopy ? (12 + (seed % 4) * 2.4) : (4.8 + (seed % 3) * 1.1);
          const leafMat = canopyMats[seed % canopyMats.length];
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, h, 7), darkTrunkMat);
          trunk.position.y = h * 0.5;
          trunk.rotation.z = ((seed % 3) - 1) * 0.08;
          g.add(trunk);
          const crown = new THREE.Group();
          crown.position.set(Math.sin(trunk.rotation.z) * h * 0.5, h, 0);
          for (let f = 0; f < 7; f++) {
            const ang = (f / 7) * Math.PI * 2 + (seed % 5) * 0.2;
            const frond = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.6, 4), leafMat);
            frond.scale.set(1.0, 1.0, 0.28);
            frond.rotation.z = Math.PI * 0.62;
            frond.rotation.y = ang;
            frond.position.set(Math.cos(ang) * 1.45, -0.22, -Math.sin(ang) * 1.45);
            crown.add(frond);
          }
          g.add(crown);
          return g;
        }
        state._createPalmTree3D = createPalmTree3D;

        // Helper: Jungle tree using sculpted tree2.glb!
        function createJungleCanopyTree3D(seed, targetHeight = 7.2) {
          const g = new THREE.Group();
          const h = targetHeight;
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, h * 0.72, 7), darkTrunkMat);
          trunk.position.y = h * 0.36;
          g.add(trunk);
          const cMat1 = canopyMats[seed % canopyMats.length];
          const crown1 = new THREE.Mesh(new THREE.IcosahedronGeometry(h * 0.28, 1), cMat1);
          crown1.scale.set(1.2, 0.72, 1.15);
          crown1.position.y = h * 0.78;
          g.add(crown1);
          tryAttachGlb(g, 'tree2', h, (seed * 1.37) % (Math.PI * 2), -0.06);
          return g;
        }
        state._createJungleCanopyTree3D = createJungleCanopyTree3D;

        // MULTI-LAYERED RAINFOREST WALLS ALONG THE 1260m TRACK (distance-culled for 60 FPS!)
        for (let jz = 16; jz >= finishZ - 24; jz -= 12.5) {
          if (jz <= -822 && jz >= -854) continue; // Keep Crocodile Lagoon open!
          const jy = getRoadHeight(jz);
          const seed = Math.abs(Math.floor(jz));

          [-1, 1].forEach((side, sIdx) => {
            const s = seed + sIdx * 13;
            // Layer 1: Sculpted jungletree1.glb rainforest trees along the trail edges
            const nearDist = halfW + 3.4 + (s % 4) * 1.4;
            const nearRise = ((nearDist - halfW) / 115) * 20.0;
            const nearTree = createJungleCanopyTree3D(s, 6.6 + (s % 4) * 0.72);
            nearTree.position.set(side * nearDist, jy + nearRise - 0.55, jz - (s % 4));
            streetGroup.add(nearTree);
            if (state.cullableTrees) state.cullableTrees.push(nearTree);

            // Layer 2: Deep background rainforest wall (every other row)
            if (seed % 2 === 0) {
              const farDist = halfW + 11.8 + (s % 5) * 2.8;
              const farRise = ((farDist - halfW) / 115) * 20.0;
              const farTree = createJungleCanopyTree3D(s + 5, 8.2 + (s % 4) * 0.9);
              farTree.position.set(side * farDist, jy + farRise - 0.75, jz - 3);
              streetGroup.add(farTree);
              if (state.cullableTrees) state.cullableTrees.push(farTree);
            }
          });
        }

        // 14 Colorful Stylized Tropical Macaws & Toucans soaring through the jungle canopy!
        const parrotColors = [
          { body: 0xef4444, breast: 0xfacc15, wing: 0x2563eb, tip: 0xfacc15, beak: 0xf97316, isToucan: false }, // Scarlet Macaw
          { body: 0x0284c7, breast: 0xfacc15, wing: 0x38bdf8, tip: 0x1d4ed8, beak: 0x1e293b, isToucan: false }, // Blue & Gold Macaw
          { body: 0x16a34a, breast: 0x86efac, wing: 0x22c55e, tip: 0xfacc15, beak: 0xf97316, isToucan: false }, // Emerald Parrot
          { body: 0x1e293b, breast: 0xfacc15, wing: 0x0f172a, tip: 0x334155, beak: 0xf97316, isToucan: true  }  // Toco Toucan!
        ];
        const birdEyeWhiteMat = makeMat(0xffffff, 0.3);
        const birdPupilMat = makeMat(0x0f172a, 0.2);
        const birdBodyGeo = new THREE.SphereGeometry(0.24, 12, 10);
        const birdHeadGeo = new THREE.SphereGeometry(0.18, 12, 10);
        const birdWingInnerGeo = new THREE.SphereGeometry(0.32, 10, 8);
        const birdWingTipGeo = new THREE.ConeGeometry(0.16, 0.68, 6);
        const birdTailGeo = new THREE.ConeGeometry(0.08, 0.72, 5);
        for (let bi = 0; bi < 7; bi++) {
          const pc = parrotColors[bi % parrotColors.length];
          const bodyMat = makeStylizedMat(pc.body, 0.55);
          const breastMat = makeStylizedMat(pc.breast, 0.58);
          const wingMat = makeStylizedMat(pc.wing, 0.58);
          const tipMat = makeStylizedMat(pc.tip, 0.55);
          const beakMat = makeGlossyMat(pc.beak, 0.28, 0.15);

          const bg = new THREE.Group();
          // Sleek teardrop body + bright chest belly
          const bBody = new THREE.Mesh(birdBodyGeo, bodyMat);
          bBody.scale.set(0.88, 0.78, 1.75);
          const bChest = new THREE.Mesh(birdBodyGeo, breastMat);
          bChest.scale.set(0.76, 0.62, 1.25);
          bChest.position.set(0, -0.06, 0.10);
          // Distinct rounded head + cute white-ringed eyes + head crest (for macaws)
          const bHead = new THREE.Mesh(birdHeadGeo, bodyMat);
          bHead.position.set(0, 0.12, 0.36);
          [-0.12, 0.12].forEach(ex => {
            const eyeW = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), birdEyeWhiteMat);
            eyeW.position.set(ex, 0.16, 0.44);
            const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), birdPupilMat);
            pupil.position.set(ex * 1.12, 0.16, 0.48);
            bg.add(eyeW, pupil);
          });
          if (pc.isToucan) {
            // Iconic oversized colorful toucan bill with black tip!
            const bill = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), beakMat);
            bill.scale.set(0.75, 0.92, 2.65);
            bill.position.set(0, 0.11, 0.68);
            const billTip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 6), birdPupilMat);
            billTip.rotation.x = Math.PI / 2;
            billTip.position.set(0, 0.09, 0.96);
            bg.add(bill, billTip);
          } else {
            // Curved hooked parrot beak + colorful crown crest feathers
            const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 6), beakMat);
            upperBeak.rotation.x = Math.PI / 2 + 0.32;
            upperBeak.position.set(0, 0.10, 0.56);
            const crest = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.22, 5), tipMat);
            crest.rotation.x = -0.55;
            crest.position.set(0, 0.30, 0.30);
            bg.add(upperBeak, crest);
          }

          // Fanned 3-plume tropical tail feathers streaming behind!
          [-0.16, 0, 0.16].forEach((ang, ti) => {
            const plume = new THREE.Mesh(birdTailGeo, ti === 1 ? tipMat : bodyMat);
            plume.scale.set(1.0, 1.0, 0.35);
            plume.rotation.x = -Math.PI / 2;
            plume.rotation.z = ang;
            plume.position.set(Math.sin(ang) * 0.16, 0.02, -0.56 - (ti === 1 ? 0.12 : 0));
            bg.add(plume);
          });

          // Sculpted two-tone feathered wings (tapered inner airfoil + bright outer primary tip!)
          const makeWing = side => {
            const wg = new THREE.Group();
            wg.position.set(side * 0.16, 0.08, 0.06);
            const inner = new THREE.Mesh(birdWingInnerGeo, wingMat);
            inner.scale.set(1.45, 0.18, 0.72);
            inner.position.set(side * 0.36, 0, -0.02);
            const outer = new THREE.Mesh(birdWingTipGeo, tipMat);
            outer.scale.set(1.0, 1.0, 0.32);
            outer.rotation.z = side > 0 ? -Math.PI / 2 : Math.PI / 2;
            outer.position.set(side * 0.88, -0.02, -0.08);
            wg.add(inner, outer);
            return wg;
          };
          const wingL = makeWing(-1);
          const wingR = makeWing(1);

          bg.add(bBody, bChest, bHead, wingL, wingR);
          bg.scale.setScalar(1.32 + (bi % 3) * 0.18);

          const birdZ = -40 - bi * 85;
          const birdY = getRoadHeight(birdZ) + 5.0 + (bi % 4) * 2.0;
          const startX = ((bi * 9) % 28) - 14;
          const dir = bi % 2 === 0 ? 1 : -1;
          bg.position.set(startX, birdY, birdZ);
          bg.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          streetGroup.add(bg);
          state.canyonBirds.push({
            group: bg,
            wingL,
            wingR,
            x: startX,
            y: birdY,
            z: birdZ,
            dir,
            speed: 6.2 + (bi % 4) * 1.5,
            phase: bi * 0.9
          });
        }

        // Ancient mossy stone materials (used for the grand Finish Line Temple Ruins Arch!)
        const stoneMat = makeStylizedMat(0x6b7280, 0.9, 0.04);
        const mossStoneMat = makeStylizedMat(0x166534, 0.9, 0.02);

        // 4 JUNGLE MONKEYS TOGETHER: clustered in a stationary dancing troupe!
        const monkeyFur = makeStylizedMat(0x7c2d12, 0.84, 0.02);
        const monkeyFace = makeStylizedMat(0xfed7aa, 0.82, 0.02);
        const mEyeMat = makeMat(0x0f172a, 0.2);
        const monkeySpecs = [
          { role: 'dancing', z: -310.0, x: -7.2 },
          { role: 'dancing', z: -313.5, x: -5.8 },
          { role: 'dancing', z: -311.5, x: -4.4 },
          { role: 'dancing', z: -314.8, x: -4.9 }
        ];
        monkeySpecs.forEach((ms, mi) => {
          const mg = new THREE.Group();
          const mBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), monkeyFur);
          mBody.scale.set(0.85, 1.1, 0.85);
          mBody.position.y = 0.56;
          const mHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), monkeyFur);
          mHead.position.set(0, 0.96, 0.08);
          const mSnout = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), monkeyFace);
          mSnout.position.set(0, 0.92, 0.24);
          [-0.08, 0.08].forEach(ex => {
            const ear = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), monkeyFace);
            ear.position.set(ex * 3.1, 0.96, 0.04);
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 7, 6), mEyeMat);
            eye.position.set(ex, 0.98, 0.3);
            mg.add(ear, eye);
          });
          const mTail = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.042, 6, 12, Math.PI * 1.3), monkeyFur);
          mTail.position.set(0, 0.65, -0.35);
          mTail.rotation.y = Math.PI / 2;

          const gloveMat = makeStylizedMat(0xef4444, 0.45, 0.08);
          const mArms = [];
          [-0.28, 0.28].forEach(ax => {
            const armPiv = new THREE.Group();
            armPiv.position.set(ax, 0.72, 0.02);
            const armMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.44, 6), monkeyFur);
            armMesh.position.y = -0.2;
            const paw = new THREE.Mesh(new THREE.SphereGeometry(ms.role === 'boxing' ? 0.115 : 0.068, 8, 6), ms.role === 'boxing' ? gloveMat : monkeyFace);
            paw.position.y = -0.42;
            armPiv.add(armMesh, paw);
            mg.add(armPiv);
            mArms.push(armPiv);
          });
          const mLegs = [];
          [-0.14, 0.14].forEach(lx => {
            const legPiv = new THREE.Group();
            legPiv.position.set(lx, 0.34, 0);
            const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.34, 6), monkeyFur);
            legMesh.position.y = -0.16;
            const foot = new THREE.Mesh(new THREE.SphereGeometry(0.072, 6, 6), monkeyFace);
            foot.scale.set(1.0, 0.65, 1.35);
            foot.position.set(0, -0.32, 0.04);
            legPiv.add(legMesh, foot);
            mg.add(legPiv);
            mLegs.push(legPiv);
          });

          mg.add(mBody, mHead, mSnout, mTail);
          mg.scale.setScalar(1.24);

          const mx = typeof ms.x === 'number' ? ms.x : activeLanes[ms.laneIdx || 0];
          mg.position.set(mx, getRoadHeight(ms.z), ms.z);
          mg.rotation.y = 0;
          streetGroup.add(mg);
          const mEntry = {
            group: mg,
            role: ms.role,
            arms: mArms,
            legs: mLegs,
            x: mx,
            z: ms.z,
            startX: mx,
            targetX: mx,
            laneIdx: ms.laneIdx || 0,
            diveT: 0,
            fleeing: false,
            phase: mi * 1.4,
            glbMixer: null
          };
          state.jungleMonkeys.push(mEntry);

          // Automatic drop-in support for www/models/monkey.glb (direct gltfLoader load so SkinnedMesh skeleton binds cleanly in Three r128!)
          if (gltfLoader && AVAILABLE_GLB_MODELS.monkey) {
            gltfLoader.load('./models/monkey.glb?v=12j', gltf => {
              if (!gltf || !gltf.scene || !mg) return;
              const mModel = gltf.scene;
              mModel.position.set(0, 0, 0);
              mModel.rotation.set(0, 0, 0);
              mModel.scale.set(1, 1, 1);
              mModel.updateMatrixWorld(true);
              const box = new THREE.Box3().setFromObject(mModel);
              const size = new THREE.Vector3();
              const center = new THREE.Vector3();
              box.getSize(size);
              box.getCenter(center);
              const scale = 1.28 / Math.max(0.001, size.y);
              mModel.scale.setScalar(scale);
              mModel.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
              normalizeCharacterGlbMaterials(mModel);
              mg.scale.setScalar(1.0);
              mg.children.forEach(c => { c.visible = false; });
              mg.add(mModel);
              if (gltf.animations && gltf.animations.length > 0) {
                const mixer = new THREE.AnimationMixer(mModel);
                const rawDance = gltf.animations.find(a => /dance|idle/i.test(a.name)) || gltf.animations[0];
                const clip = rawDance.clone();
                clip.tracks.forEach(tr => {
                  if (/\.position$/i.test(tr.name) && /hips|root/i.test(tr.name)) {
                    const v = tr.values, bx = v[0], bz = v[2];
                    for (let k = 0; k < v.length; k += 3) { v[k] = bx; v[k + 2] = bz; }
                  }
                });
                const act = mixer.clipAction(clip);
                act.time = (mi * 0.42) % Math.max(0.4, clip.duration || 1);
                act.play();
                mEntry.glbMixer = mixer;
              }
            });
          }
        });

        // ---- 1 PROWLING BLACK PANTHER ----
        const pantherMat = makeStylizedMat(0x111827, 0.55, 0.15);
        const pantherEyeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        [-660].forEach((pz, pi) => {
          const pg = new THREE.Group();
          const pBody = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), pantherMat);
          pBody.scale.set(0.76, 0.72, 1.85);
          pBody.position.set(0, 0.74, 0);
          pBody.castShadow = true;
          const pHead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.29, 1), pantherMat);
          pHead.position.set(0, 0.94, 0.88);
          const pSnout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), pantherMat);
          pSnout.position.set(0, 0.86, 1.12);
          [-0.14, 0.14].forEach(ex => {
            const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 4), pantherMat);
            ear.position.set(ex, 1.18, 0.82);
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 7, 6), pantherEyeMat);
            eye.position.set(ex * 0.85, 0.98, 1.12);
            pg.add(ear, eye);
          });
          const pTail = new THREE.Group();
          pTail.position.set(0, 0.8, -0.82);
          const pTailMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.035, 1.15, 6), pantherMat);
          pTailMesh.rotation.x = -1.1;
          pTailMesh.position.set(0, 0.22, -0.45);
          pTail.add(pTailMesh);
          const pLegs = [];
          [[-0.24, 0.52], [0.24, 0.52], [-0.24, -0.52], [0.24, -0.52]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.68, 6), pantherMat);
            leg.position.set(lx, 0.34, lz);
            pg.add(leg);
            pLegs.push(leg);
          });
          pg.add(pBody, pHead, pSnout, pTail);
          pg.scale.setScalar(1.22);

          const pLane = (pi * 2 + 1) % laneCount;
          const px = activeLanes[pLane];
          pg.position.set(px, getRoadHeight(pz), pz);
          pg.rotation.y = 0; // Running uphill (+Z) straight towards the player!
          streetGroup.add(pg);
          state.junglePanthers.push({
            group: pg,
            legs: pLegs,
            tail: pTail,
            laneIdx: pLane,
            x: px,
            z: pz,
            speed: 5.2 + (pi % 2) * 0.9,
            phase: pi * 1.7
          });
        });

        // ---- 1 GIANT 2-LANE SLITHERING JUNGLE PYTHON ----
        const snakeMainMat = makeStylizedMat(0x15803d, 0.65, 0.1);
        const snakeSpotMat = makeStylizedMat(0xeab308, 0.6, 0.1);
        const snakeTongueMat = makeMat(0xef4444, 0.4);
        [-470].forEach((sz, si) => {
          const startLane = Math.floor(Math.random() * (laneCount - 1));
          const sx = (activeLanes[startLane] + activeLanes[startLane + 1]) * 0.5;
          const sy = getRoadHeight(sz);
          const sg = new THREE.Group();
          const segs = [];
          const segCount = 10;
          for (let k = 0; k < segCount; k++) {
            const frac = k / (segCount - 1);
            const r = k === 0 ? 0.42 : (0.38 - frac * 0.18);
            const seg = new THREE.Mesh(
              new THREE.SphereGeometry(r, 9, 8),
              k % 2 === 0 ? snakeMainMat : snakeSpotMat
            );
            seg.scale.set(1.25, 0.78, 1.0);
            const lx = -2.6 + frac * 5.2;
            seg.position.set(lx, r * 0.72, 0);
            sg.add(seg);
            segs.push({ mesh: seg, baseX: lx, idx: k });
          }
          // Snake eyes & forked red tongue on head (segment 0 at x = -2.6)
          [-0.16, 0.16].forEach(ez => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), pantherEyeMat);
            eye.position.set(-2.92, 0.42, ez);
            sg.add(eye);
          });
          const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.12), snakeTongueMat);
          tongue.position.set(-3.18, 0.28, 0);
          sg.add(tongue);

          sg.position.set(sx, sy, sz);
          streetGroup.add(sg);
          state.jungleSnakes.push({
            group: sg,
            segs,
            tongue,
            x: sx,
            z: sz,
            halfW: 2.85,
            lanes: [startLane, startLane + 1],
            phase: si * 1.9
          });
        });

        // ---- 1 JUNGLE ELEPHANT LUMBERING UPHILL TOWARDS THE PLAYER ----
        const eleMat = makeStylizedMat(0x64748b, 0.85, 0.02);
        const eleDark = makeStylizedMat(0x475569, 0.88, 0.02);
        const tuskMat = makeMat(0xfef9c3, 0.35);
        [-1035].forEach((ez, ei) => {
          const eg = new THREE.Group();
          const eBody = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), eleMat);
          eBody.scale.set(0.95, 0.92, 1.32);
          eBody.position.set(0, 1.38, 0);
          eBody.castShadow = true;
          const eHead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), eleMat);
          eHead.position.set(0, 1.65, 1.05);
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 1.15, 7), eleMat);
          trunk.position.set(0, 1.12, 1.62);
          trunk.rotation.x = 0.28;
          const earL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.62), eleDark);
          earL.position.set(-0.62, 1.68, 0.88);
          earL.rotation.y = 0.4;
          const earR = earL.clone();
          earR.position.x = 0.62;
          earR.rotation.y = -0.4;
          [-0.22, 0.22].forEach(tx => {
            const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.45, 6), tuskMat);
            tusk.rotation.x = Math.PI / 2 - 0.35;
            tusk.position.set(tx, 1.35, 1.56);
            eg.add(tusk);
          });
          const eLegs = [];
          [[-0.48, 0.62], [0.48, 0.62], [-0.48, -0.62], [0.48, -0.62]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.92, 8), eleDark);
            leg.position.set(lx, 0.46, lz);
            eg.add(leg);
            eLegs.push(leg);
          });
          eg.add(eBody, eHead, trunk, earL, earR);
          eg.scale.setScalar(1.08);

          const eLane = (ei * 3 + 2) % laneCount;
          const ex = activeLanes[eLane];
          eg.position.set(ex, getRoadHeight(ez), ez);
          eg.rotation.y = 0; // Lumbering uphill (+Z) towards the player!
          streetGroup.add(eg);
          state.jungleElephants.push({
            group: eg,
            trunk,
            earL,
            earR,
            legs: eLegs,
            laneIdx: eLane,
            x: ex,
            z: ez,
            speed: 2.8,
            phase: ei * 2.3
          });
        });

        // ---- 1 BIG SILVERBACK GORILLA IN THE FINAL STRAIGHT (-1110 clearing): BEATS CHEST -> POINTS AT PLAYER -> MOVES INTO PLAYER'S LANE! ----
        {
          const gorFur = makeStylizedMat(0x1f2937, 0.85, 0.04);
          const gorChestMat = makeStylizedMat(0x374151, 0.82, 0.04);
          const gorSilver = makeStylizedMat(0x9ca3af, 0.78, 0.06);
          const gorSkin = makeStylizedMat(0x111827, 0.65, 0.08);
          const gorEyeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

          const gg = new THREE.Group();
          // Massive muscular torso + silverback saddle
          const gTorso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 1), gorFur);
          gTorso.scale.set(1.18, 1.12, 0.88);
          gTorso.position.set(0, 1.25, 0);
          gTorso.castShadow = true;
          const gChest = new THREE.Mesh(new THREE.SphereGeometry(0.56, 10, 8), gorChestMat);
          gChest.scale.set(1.15, 0.95, 0.6);
          gChest.position.set(0, 1.28, 0.34);
          const gSilverBack = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), gorSilver);
          gSilverBack.scale.set(1.05, 1.0, 0.55);
          gSilverBack.position.set(0, 1.32, -0.32);

          // Head with strong brow ridge & intense eyes
          const gHead = new THREE.Group();
          gHead.position.set(0, 2.08, 0.14);
          const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), gorFur);
          skull.scale.set(0.95, 1.05, 1.0);
          const brow = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.32), gorFur);
          brow.position.set(0, 0.1, 0.28);
          const face = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 0.28), gorSkin);
          face.position.set(0, -0.08, 0.28);
          [-0.14, 0.14].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 7, 6), gorEyeMat);
            eye.position.set(ex, 0.02, 0.42);
            const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), gorSkin);
            ear.position.set(ex * 3.0, 0.02, 0.02);
            gHead.add(eye, ear);
          });
          gHead.add(skull, brow, face);

          // Huge articulated arms (right arm has a pointing finger for when he spots the player!)
          const gArmL = new THREE.Group();
          gArmL.position.set(-0.88, 1.68, 0.04);
          const aLMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 1.18, 8), gorFur);
          aLMesh.position.y = -0.56;
          const fistL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), gorSkin);
          fistL.position.y = -1.16;
          gArmL.add(aLMesh, fistL);

          const gArmR = new THREE.Group();
          gArmR.position.set(0.88, 1.68, 0.04);
          const aRMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 1.18, 8), gorFur);
          aRMesh.position.y = -0.56;
          const fistR = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), gorSkin);
          fistR.position.y = -1.16;
          const pointFinger = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.42, 6), gorSkin);
          pointFinger.position.set(0, -1.42, 0.04);
          pointFinger.visible = false;
          gArmR.add(aRMesh, fistR, pointFinger);

          // Sturdy muscular legs
          const gLegs = [];
          [-0.42, 0.42].forEach(lx => {
            const legPiv = new THREE.Group();
            legPiv.position.set(lx, 0.68, 0);
            const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.72, 8), gorFur);
            legMesh.position.y = -0.34;
            const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.48), gorSkin);
            foot.position.set(0, -0.64, 0.1);
            legPiv.add(legMesh, foot);
            gg.add(legPiv);
            gLegs.push(legPiv);
          });

          gg.add(gTorso, gChest, gSilverBack, gHead, gArmL, gArmR);
          gg.scale.setScalar(1.85);

          const gz = -1110;
          const gx = activeLanes[2];
          gg.position.set(gx, getRoadHeight(gz), gz);
          gg.rotation.y = 0; // Facing uphill (+Z) toward the approaching player!
          streetGroup.add(gg);
          state.jungleGorilla = {
            group: gg,
            head: gHead,
            armL: gArmL,
            armR: gArmR,
            pointFinger,
            legs: gLegs,
            x: gx,
            z: gz,
            warned: false,
            angryTimer: 0,
            isCharging: false,
            glbMixer: null,
            angryAction: null,
            runAction: null,
            activeAction: null
          };
          // Swap in sculpted animated www/models/Gorilla.glb (direct gltfLoader load so SkinnedMesh skeleton binds cleanly in Three r128!)
          if (gltfLoader && AVAILABLE_GLB_MODELS.Gorilla) {
            gltfLoader.load('./models/Gorilla.glb?v=12i', gltf => {
              if (!gltf || !gltf.scene || !state.jungleGorilla || state.jungleGorilla.group !== gg) return;
              const gModel = gltf.scene;
              gModel.position.set(0, 0, 0);
              gModel.rotation.set(0, 0, 0);
              gModel.scale.set(1, 1, 1);
              gModel.updateMatrixWorld(true);
              const box = new THREE.Box3().setFromObject(gModel);
              const size = new THREE.Vector3();
              const center = new THREE.Vector3();
              box.getSize(size);
              box.getCenter(center);
              const scale = 3.55 / Math.max(0.001, size.y);
              gModel.scale.setScalar(scale);
              gModel.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
              normalizeCharacterGlbMaterials(gModel);
              gg.scale.setScalar(1.0);
              gg.children.forEach(ch => { ch.visible = false; });
              gg.add(gModel);
              if (gltf.animations && gltf.animations.length > 0) {
                const gMixer = new THREE.AnimationMixer(gModel);
                const stripRootMotion = clip => {
                  const c = clip.clone();
                  c.tracks.forEach(tr => {
                    if (/\.position$/i.test(tr.name) && /hips|root/i.test(tr.name)) {
                      const v = tr.values, bx = v[0], bz = v[2];
                      for (let k = 0; k < v.length; k += 3) { v[k] = bx; v[k + 2] = bz; }
                    }
                  });
                  return c;
                };
                const rawAngry = gltf.animations.find(a => /angry/i.test(a.name)) || gltf.animations[0];
                const rawRun = gltf.animations.find(a => /^run$/i.test(a.name) || /run/i.test(a.name)) || rawAngry;
                const angryAct = gMixer.clipAction(stripRootMotion(rawAngry));
                const runAct = gMixer.clipAction(stripRootMotion(rawRun));
                angryAct.play();
                state.jungleGorilla.glbMixer = gMixer;
                state.jungleGorilla.angryAction = angryAct;
                state.jungleGorilla.runAction = runAct;
                state.jungleGorilla.activeAction = angryAct;
              }
            });
          }
        }

        // 3. CROCODILE LAGOON JUMP (-824 -> -852, glowing emerald water + 5 SNAPPING CROCODILES!)
        const lagoonCenterZ = -838;
        const lagoonY = getRoadHeight(lagoonCenterZ);
        const lagoonTex = getProceduralTexture('jungle_lagoon', 10, 2);
        const lagoonMat = new THREE.MeshStandardMaterial({
          map: lagoonTex,
          color: 0x2dd4bf,
          emissive: 0x0f766e,
          emissiveIntensity: 0.35,
          roughness: 0.14,
          metalness: 0.2,
          transparent: true,
          opacity: 0.95
        });
        state.crossRiverMat = lagoonMat;
        const lagoonMesh = new THREE.Mesh(new THREE.PlaneGeometry(260, 29), lagoonMat);
        lagoonMesh.rotation.x = -Math.PI / 2;
        lagoonMesh.position.set(0, lagoonY - 1.5, lagoonCenterZ);
        streetGroup.add(lagoonMesh);

        // 5 Stylized 3D Crocodiles swimming & snapping their jaws in the lagoon below!
        const crocMat = makeStylizedMat(0x166534, 0.78, 0.05);
        const crocLight = makeStylizedMat(0x4d7c0f, 0.8, 0.04);
        const crocEyeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const toothMat = makeMat(0xffffff, 0.3);
        for (let ci = 0; ci < 5; ci++) {
          const cg = new THREE.Group();
          const cBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 2.8), crocMat);
          cBody.position.y = 0.12;
          const cTail = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.8, 5), crocMat);
          cTail.rotation.x = -Math.PI / 2;
          cTail.position.set(0, 0.1, -2.2);
          // Ridge scales along back
          [-0.8, -0.2, 0.4, 1.0].forEach(sz => {
            const sc = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.32), crocLight);
            sc.position.set(0, 0.36, sz);
            cg.add(sc);
          });
          // Snapping upper & lower jaw!
          const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 1.25), crocLight);
          lowerJaw.position.set(0, 0.05, 1.95);
          const upperJawPivot = new THREE.Group();
          upperJawPivot.position.set(0, 0.22, 1.35);
          const upperJaw = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 1.28), crocMat);
          upperJaw.position.set(0, 0, 0.62);
          [-0.22, 0.22].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), crocEyeMat);
            eye.position.set(ex, 0.14, 0.12);
            const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.15, 4), toothMat);
            tooth.rotation.x = Math.PI;
            tooth.position.set(ex * 1.4, -0.1, 0.95);
            upperJawPivot.add(eye, tooth);
          });
          upperJawPivot.add(upperJaw);
          cg.add(cBody, cTail, lowerJaw, upperJawPivot);
          cg.scale.setScalar(1.32);

          const cx = -11 + ci * 5.5;
          const cz = lagoonCenterZ + ((ci % 3) - 1) * 5.2;
          const dir = ci % 2 === 0 ? 1 : -1;
          cg.position.set(cx, lagoonY - 1.42, cz);
          cg.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          streetGroup.add(cg);
          state.jungleCrocs.push({
            group: cg,
            jaw: upperJawPivot,
            x: cx,
            y: lagoonY - 1.42,
            z: cz,
            dir,
            speed: 2.2 + (ci % 3) * 0.6,
            phase: ci * 1.4
          });
        }
      } else {
        streetGroup.add(buildHillRibbon(halfW * 2, zStart, zEnd, 0.0, dirtTrailMat, 0, trailSegs));
        streetGroup.add(buildMountainBankRibbon(-1, -halfW, 115, 16.0, zStart, zEnd, trailSegs, alpineBankMat));
        streetGroup.add(buildMountainBankRibbon( 1,  halfW, 115, 16.0, zStart, zEnd, trailSegs, alpineBankMat));
      }

      function createCactus3D(seed) {
        const g = new THREE.Group();
        const cMat = makeStylizedMat(seed % 2 === 0 ? 0x2e7d32 : 0x3f8f29, 0.85, 0.02);
        const trunkH = 2.1 + (seed % 3) * 0.45;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, trunkH, 8), cMat);
        trunk.position.y = trunkH / 2;
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), cMat);
        cap.position.y = trunkH;
        g.add(trunk, cap);
        // Classic saguaro arms
        [-1, 1].forEach((side, idx) => {
          if (idx === 1 && seed % 3 === 0) return;
          const armH = 0.8 + ((seed + idx) % 2) * 0.35;
          const armY = trunkH * (0.46 + idx * 0.14);
          const horiz = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.56, 7), cMat);
          horiz.rotation.z = Math.PI / 2;
          horiz.position.set(side * 0.36, armY, 0);
          const vert = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, armH, 7), cMat);
          vert.position.set(side * 0.62, armY + armH * 0.5, 0);
          const aCap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 7, 6), cMat);
          aCap.position.set(side * 0.62, armY + armH, 0);
          g.add(horiz, vert, aCap);
        });
        g.rotation.y = (seed % 6) * 0.55;
        return g;
      }

      function createDesertRock3D(seed, mat) {
        const g = new THREE.Group();
        const main = new THREE.Mesh(new THREE.DodecahedronGeometry(0.82 + (seed % 3) * 0.22, 0), mat);
        main.scale.set(1.2, 0.78, 1.05);
        main.position.y = 0.48;
        const sub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 0), mat);
        sub.position.set((seed % 2 === 0 ? 0.62 : -0.62), 0.28, 0.22);
        g.add(main, sub);
        g.rotation.y = seed * 0.7;
        return g;
      }

      // Flicker-free stacked alpine peaks (or flat-topped Texas desert buttes before the jump!)
      const rockMat = makeMat(isCanyon ? 0xa85520 : 0x57534e, 0.92, 0.04);
      const snowCapMat = makeMat(isCanyon ? 0xd97706 : 0xf8fafc, 0.85, 0.02);
      for (let z = 14; z > finishZ - 36; z -= 44) {
        if (isCanyon && z < -415) continue; // Lower canyon uses towering striated cliff walls instead!
        if (isJungle) continue; // Jungle uses dense tropical palms & ancient temples instead of snow peaks!
        const y = getRoadHeight(z);
        [-1, 1].forEach((side, sIdx) => {
          const seed = Math.abs(Math.floor(z)) + sIdx * 17 + (isRace ? 9 : 0);
          if (isCanyon) {
            // Distant flat-topped Texas desert mesas on the horizon
            const mesaH = 12 + (seed % 10);
            const mesaR = 14 + (seed % 8);
            const mesa = new THREE.Mesh(new THREE.CylinderGeometry(mesaR * 0.65, mesaR, mesaH, 7), rockMat);
            mesa.position.set(side * (halfW + 46 + (seed % 14)), y + mesaH * 0.45, z - sIdx * 16);
            streetGroup.add(mesa);
          } else {
            const peakH = 30 + (seed % 20);
            const peakR = 16 + (seed % 6);
            const peak = createAlpinePeak3D(peakR, peakH, rockMat, snowCapMat);
            peak.position.set(side * (halfW + 34 + (seed % 9)), y - 1.5, z - sIdx * 18);
            streetGroup.add(peak);
          }
        });
      }

      // Wooden trail edge posts, bright trail pennants & scenic desert cacti/rocks (or mountain pines)
      const postMat = makeMat(0x78350f, 0.88);
      const flagCols = [0xef4444, 0xfacc15, 0x38bdf8, 0xf97316];
      let flagIdx = 0;
      for (let z = 8; z >= finishZ + 14; z -= 11) {
        if (isCanyon && ((z <= -418 && z >= -492) || (z <= -878 && z >= -908))) continue;
        if (isJungle) continue; // Jungle already has its own dense multi-layered rainforest walls & vines!
        const y = getRoadHeight(z);
        [-(halfW + 0.35), halfW + 0.35].forEach(sideX => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.35, 8), postMat);
          post.position.set(sideX, y + 0.65, z);
          const pennant = new THREE.Mesh(
            new THREE.ConeGeometry(0.18, 0.42, 3),
            makeMat(flagCols[flagIdx % flagCols.length], 0.6)
          );
          pennant.rotation.z = sideX < 0 ? -Math.PI / 2 : Math.PI / 2;
          pennant.position.set(sideX + (sideX < 0 ? 0.2 : -0.2), y + 1.18, z);
          streetGroup.add(post, pennant);
          if (state.cullableTrees) state.cullableTrees.push(post, pennant);
          flagIdx++;
        });

        // Scenic pines (Mountain) OR Texas desert cacti & rugged sandstone boulders (Grand Canyon)!
        [-1, 1].forEach((side, sIdx) => {
          const seed = Math.abs(Math.floor(z)) + sIdx * 11 + (isRace ? 7 : 0);
          if (isCanyon) {
            const inUpperDesert = z > -418;
            const distOut = halfW + 2.6 + (seed % 5) * (inUpperDesert ? 3.2 : 2.2);
            const bankRise = inUpperDesert ? ((distOut - halfW) / 130) * 3.5 : ((distOut - halfW) / 120) * 12.0;
            if (inUpperDesert) {
              const cactus = createCactus3D(seed);
              cactus.scale.setScalar(1.0 + (seed % 3) * 0.22);
              cactus.position.set(side * distOut, y + bankRise, z - (seed % 5));
              streetGroup.add(cactus);
              if (state.cullableTrees) state.cullableTrees.push(cactus);
            }
            // Extra desert sandstone boulders along upper desert & left canyon edges (keep right riverside grassy & tree-lined!)
            if (!(side > 0 && z <= -870)) {
              const bDist = halfW + 1.8 + (seed % 4) * (inUpperDesert ? 1.8 : 1.6);
              const bRise = inUpperDesert ? ((bDist - halfW) / 130) * 3.5 : ((bDist - halfW) / 120) * 12.0;
              const boulder = createDesertRock3D(seed, rockMat);
              boulder.scale.setScalar(0.95 + (seed % 3) * 0.3);
              boulder.position.set(side * bDist, y + bRise, z - 3);
              streetGroup.add(boulder);
              if (state.cullableTrees) state.cullableTrees.push(boulder);
            }
          } else if (isJungle && state._createJungleCanopyTree3D) {
            // Reduced side jungle trees by 40% & distance-culled for silky-smooth Jungle Race performance!
            if (seed % 5 >= 2) {
              const distOut = halfW + 3.2 + (seed % 5) * 2.4;
              const bankRise = ((distOut - halfW) / 110) * 17.0;
              const jTree = state._createJungleCanopyTree3D(seed, 7.4 + (seed % 3) * 0.9);
              jTree.position.set(side * distOut, y + bankRise - 0.55, z - (seed % 5));
              streetGroup.add(jTree);
              if (state.cullableTrees) state.cullableTrees.push(jTree);
            }
          } else {
            const distOut = halfW + 3.3 + (seed % 6) * 2.1;
            const bankRise = ((distOut - halfW) / 115) * 16.0;
            const tr = createTreeProp(seed, false, true);
            tr.traverse(o => { if (o.isMesh) o.castShadow = false; });
            tr.scale.setScalar(1.22 + (seed % 3) * 0.22);
            tr.position.set(side * distOut, y + bankRise - 0.15, z - (seed % 5));
            streetGroup.add(tr);

            if (seed % 3 === 0) {
              const bDist = halfW + 2.0 + (seed % 3) * 1.1;
              const bRise = ((bDist - halfW) / 115) * 16.0;
              const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85 + (seed % 3) * 0.3, 0), rockMat);
              boulder.scale.set(1.2, 0.78, 1.0);
              boulder.position.set(side * bDist, y + bRise + 0.25, z - 4);
              streetGroup.add(boulder);
              if (state.cullableTrees) state.cullableTrees.push(boulder);
            }
          }
        });
      }

      // ---- DIRT JUMPS ACROSS THE 1260m MOUNTAIN DESCENT ----
      const dirtRampTex = getProceduralTexture('dirt_ramp', 1, 1);
      const rampDeckMat = new THREE.MeshStandardMaterial({ map: dirtRampTex, roughness: 0.85 });
      const dirtMoundMat = makeMat(0x78350f, 0.92);
      const sideLogMat = makeMat(0x5c361e, 0.9);
      const rampZones = [];

      // ---- GRAND CANYON MEGA CLIFF JUMP: 6 RAMPS IN A ROW ACROSS EVERY LANE AT 1/3 (-416) ----
      if (isCanyon) {
        const cliffRampZ = -416;
        const cliffRampY = getRoadHeight(cliffRampZ);
        const megaDeckMat = new THREE.MeshStandardMaterial({
          map: dirtRampTex,
          color: 0xfef08a,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.32,
          roughness: 0.72
        });
        for (let l = 0; l < laneCount; l++) {
          const rx = activeLanes[l];
          const rampGrp = new THREE.Group();
          const rampDeck = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.3, 5.4), megaDeckMat);
          rampDeck.rotation.x = 0.34;
          rampDeck.position.y = 0.85;
          rampDeck.castShadow = true;
          const dirtMound = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.25, 2.2), dirtMoundMat);
          dirtMound.position.set(0, 0.58, -1.65);
          rampGrp.add(rampDeck, dirtMound);
          rampGrp.position.set(rx, cliffRampY, cliffRampZ);
          rampGrp.rotation.x = getRoadSlope(cliffRampZ);
          streetGroup.add(rampGrp);

          state.ramps.push({ x: rx, z: cliffRampZ, laneIdx: l, used: false, isDirt: true, isMegaCliff: true });
          rampZones.push({ z: cliffRampZ, laneIdx: l });
        }

        // ONLY ONE glowing jump ramp over the crossing river at z = -876 (miss it and you SPLASH!)
        const riverRampZ = -876;
        const riverRampY = getRoadHeight(riverRampZ);
        const riverJumpLane = 2 + Math.floor(Math.random() * 2);
        state.riverJumpLane = riverJumpLane;
        const riverDeckMat = new THREE.MeshStandardMaterial({
          map: dirtRampTex,
          color: 0xbae6fd,
          emissive: 0x0284c7,
          emissiveIntensity: 0.42,
          roughness: 0.65
        });
        {
          const rx = activeLanes[riverJumpLane];
          const rampGrp = new THREE.Group();
          const rampDeck = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.28, 5.4), riverDeckMat);
          rampDeck.rotation.x = 0.32;
          rampDeck.position.y = 0.78;
          rampDeck.castShadow = true;
          const dirtMound = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 2.0), dirtMoundMat);
          dirtMound.position.set(0, 0.52, -1.58);
          rampGrp.add(rampDeck, dirtMound);
          rampGrp.position.set(rx, riverRampY, riverRampZ);
          rampGrp.rotation.x = getRoadSlope(riverRampZ);
          streetGroup.add(rampGrp);

          state.ramps.push({ x: rx, z: riverRampZ, laneIdx: riverJumpLane, used: false, isDirt: true, isRiverJump: true });
          rampZones.push({ z: riverRampZ, laneIdx: riverJumpLane });
        }
      }

      if (isJungle) {
        // Arched wooden plank BRIDGE spanning the Crocodile Lagoon across lanes 2 & 3 (with a crest launch for big air!)
        const bridgeStartZ = -823;
        const bridgeEndZ = -853;
        const bridgeMidZ = -838;
        const bridgeY = getRoadHeight(bridgeMidZ);
        state.riverJumpLane = 2;
        const bridgeDeckMat = new THREE.MeshStandardMaterial({
          map: getProceduralTexture('jungle_bridge', 1, 4),
          roughness: 0.82
        });
        const bridgePostMat = makeMat(0x78350f, 0.88);
        const bridgeRopeMat = makeMat(0xd97706, 0.85);
        const bridgeGrp = new THREE.Group();
        const bridgeW = 6.2; // Covers center lanes 2 & 3 cleanly!

        // Gentle upward entry ramp -> arched crest -> downward exit ramp across the 30m crocodile lagoon
        const upDeck = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.32, 15.8), bridgeDeckMat);
        upDeck.position.set(0, bridgeY + 1.05, -830.5);
        upDeck.rotation.x = 0.14;
        upDeck.castShadow = true;
        const downDeck = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.32, 15.8), bridgeDeckMat);
        downDeck.position.set(0, bridgeY + 1.05, -845.5);
        downDeck.rotation.x = -0.14;
        downDeck.castShadow = true;
        bridgeGrp.add(upDeck, downDeck);

        // Wooden side posts & rope rails along both edges of the arched lagoon bridge
        for (let bz = bridgeStartZ; bz >= bridgeEndZ; bz -= 5) {
          const archH = Math.sin(((bridgeStartZ - bz) / (bridgeStartZ - bridgeEndZ)) * Math.PI) * 2.15;
          [-bridgeW * 0.5, bridgeW * 0.5].forEach(sx => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.45, 7), bridgePostMat);
            post.position.set(sx, bridgeY + archH + 0.72, bz);
            bridgeGrp.add(post);
          });
        }
        [-bridgeW * 0.5, bridgeW * 0.5].forEach(sx => {
          const rUp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 15.8), bridgeRopeMat);
          rUp.position.set(sx, bridgeY + 2.1, -830.5);
          rUp.rotation.x = 0.14;
          const rDown = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 15.8), bridgeRopeMat);
          rDown.position.set(sx, bridgeY + 2.1, -845.5);
          rDown.rotation.x = -0.14;
          bridgeGrp.add(rUp, rDown);
        });
        streetGroup.add(bridgeGrp);

        // Launch trigger at the top crest of the arched bridge so you ride UP tilted up, pop into the air, and tilt DOWN onto the exit ramp!
        [2, 3].forEach(l => {
          const rx = activeLanes[l];
          state.ramps.push({ x: rx, z: -837.5, laneIdx: l, used: false, isDirt: true, isLagoonJump: true });
          rampZones.push({ z: -837.5, laneIdx: l });
        });
      }

      for (let i = 0; i < cfg.rampCount; i++) {
        const frac = (i + (isRace ? 0.42 : 0.55)) / (cfg.rampCount + 0.35);
        const rz = -(26 + frac * (cfg.routeLength - 68));
        // Keep generous clear approach before mega cliff jump, river jump, and croc lagoon jump!
        if (isCanyon && ((rz < -350 && rz > -565) || (rz < -755 && rz > -945))) continue;
        if (isJungle && ((rz < -710 && rz > -890) || (rz < -1080 && rz > -1140))) continue;
        const laneIdx = isRace ? ((i * 5 + 2) % laneCount) : ((i * 3 + 1) % laneCount);
        const rx = activeLanes[laneIdx];
        const ry = getRoadHeight(rz);

        const rampGrp = new THREE.Group();
        const rampDeck = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.26, 4.6), rampDeckMat);
        rampDeck.rotation.x = 0.28;
        rampDeck.position.y = 0.6;
        rampDeck.castShadow = true;

        // Tucked neatly beneath the ramp deck so faces never z-fight
        const dirtMound = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.82, 1.72), dirtMoundMat);
        dirtMound.position.set(0, 0.38, -1.44);
        dirtMound.castShadow = true;

        [-1.34, 1.34].forEach(lx => {
          const log = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 4.55, 8), sideLogMat);
          log.rotation.x = Math.PI / 2 + 0.28;
          log.position.set(lx, 0.6, 0);
          rampGrp.add(log);
        });

        rampGrp.add(rampDeck, dirtMound);
        rampGrp.position.set(rx, ry, rz);
        rampGrp.rotation.x = getRoadSlope(rz);
        streetGroup.add(rampGrp);

        state.ramps.push({ x: rx, z: rz, laneIdx, used: false, isDirt: true });
        rampZones.push({ z: rz, laneIdx });
      }

      // ---- OBSTACLE PINE TREES ON THE TRAIL (distinct layout for Mountain Race!) ----
      const treeZones = [];
      const rootMat = new THREE.MeshStandardMaterial({
        color: 0x4d7c0f,
        roughness: 0.9,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });

      for (let i = 0; i < cfg.treeCount; i++) {
        const frac = (i + Math.random()) / (cfg.treeCount + 0.5);
        let tz = -(24 + frac * (cfg.routeLength - 64));
        if (isCanyon && ((tz < -392 && tz > -560) || (tz < -855 && tz > -936))) continue;
        if (isJungle && ((tz < -795 && tz > -895) || (tz < -1090 && tz > -1130))) continue;

        let laneIdx = Math.floor(Math.random() * laneCount);
        let placed = false;
        for (let tries = 0; tries < laneCount; tries++) {
          const cand = (laneIdx + tries) % laneCount;
          // Never place a tree in the approach or full landing zone behind any jump ramp!
          const nearRamp = rampZones.some(r =>
            (r.laneIdx === cand && tz <= r.z + 10 && tz >= r.z - 44) ||
            (Math.abs(r.laneIdx - cand) === 1 && tz <= r.z - 4 && tz >= r.z - 32)
          );
          const nearSame = treeZones.some(t => Math.abs(t.z - tz) < (isJungle ? 4.2 : 6.0) && t.laneIdx === cand);
          const crowdedRow = treeZones.filter(t => Math.abs(t.z - tz) < 4.5).length >= (laneCount - 2);
          if (!nearRamp && !nearSame && !crowdedRow) {
            laneIdx = cand;
            placed = true;
            break;
          }
        }
        if (!placed) continue;

        const tx = activeLanes[laneIdx];
        const ty = getRoadHeight(tz);
        if (isCanyon) {
          // Random mix of rugged desert boulders & Saguaro Cacti (heavier on rocks inside the canyon!)
          const isRock = Math.random() < (tz < -490 ? 0.78 : 0.58);
          const obsObj = isRock ? createDesertRock3D(i + Math.floor(Math.random() * 20), rockMat) : createCactus3D(i + Math.floor(Math.random() * 20));
          obsObj.scale.setScalar(isRock ? (0.9 + Math.random() * 0.3) : (0.92 + Math.random() * 0.24));
          obsObj.position.set(tx, ty - 0.02, tz);
          streetGroup.add(obsObj);
          if (state.cullableTrees) state.cullableTrees.push(obsObj);
          state.trailTrees.push({ x: tx, z: tz, laneIdx, kind: isRock ? 'rock' : 'cactus' });
        } else if (isJungle && state._createJungleCanopyTree3D) {
          const seed = i + Math.floor(Math.random() * 25);
          const treeObj = state._createJungleCanopyTree3D(seed, 4.7 + (seed % 3) * 0.5);
          treeObj.position.set(tx, ty - 0.08, tz);
          streetGroup.add(treeObj);
          if (state.cullableTrees) state.cullableTrees.push(treeObj);
          state.trailTrees.push({ x: tx, z: tz, laneIdx, kind: 'palm' });
        } else {
          const treeObj = createTreeProp(i + Math.floor(Math.random() * 30), false, true);
          treeObj.scale.setScalar(1.0 + Math.random() * 0.24);
          treeObj.position.set(tx, ty - 0.04, tz);

          const rootRing = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.84, 0.14, 10), rootMat);
          rootRing.position.set(tx, ty + 0.06, tz);
          streetGroup.add(rootRing, treeObj);
          if (state.cullableTrees) state.cullableTrees.push(rootRing);
          state.trailTrees.push({ x: tx, z: tz, laneIdx, kind: 'tree' });
        }
        treeZones.push({ z: tz, laneIdx });
      }

      // ---- TREKKERS HIKING UPHILL WITH TREKKING POLES (distinct layout for Mountain Race!) ----
      for (let i = 0; i < cfg.hikerCount; i++) {
        const frac = (i + (isRace ? 0.58 : 0.35)) / (cfg.hikerCount + 0.4);
        let hz = -(34 + frac * (cfg.routeLength - 72));
        if (isCanyon && hz < -392 && hz > -560) continue;
        let laneIdx = isRace ? ((i * 5 + 4) % laneCount) : ((i * 3) % laneCount);
        if (isCanyon && hz <= -925 && laneIdx < 2) laneIdx = 2 + (i % 4);
        for (let tries = 0; tries < laneCount; tries++) {
          const cand = (laneIdx + tries) % laneCount;
          const blocked =
            rampZones.some(r => r.laneIdx === cand && Math.abs(r.z - hz) < 8.5) ||
            treeZones.some(t => t.laneIdx === cand && Math.abs(t.z - hz) < 7.5);
          if (!blocked) {
            laneIdx = cand;
            break;
          }
        }
        const hx = activeLanes[laneIdx];
        const hiker = createHiker3D(i + (isRace ? 11 : 0));
        hiker.group.position.set(hx, getRoadHeight(hz), hz);
        hiker.group.rotation.y = 0; // Facing uphill (+Z)
        streetGroup.add(hiker.group);

        state.hikers.push({
          char: hiker,
          laneIdx,
          x: hx,
          z: hz,
          speed: 1.9 + (i % 3) * 0.4,
          phase: i * 1.1,
          stopped: false
        });
      }

      // ---- FALLEN TREES & HALFWAY CROSSING GRIZZLY BEAR (MOUNTAIN RACE) ----
      if (isRace && !isCanyon && !isJungle) {
        const logBarkMat = makeStylizedMat(0x5c361e, 0.9, 0.02);
        const logEndMat = makeStylizedMat(0xd6b07c, 0.85, 0.02);
        const mossMat = makeStylizedMat(0x4d7c0f, 0.88, 0.02);
        const bearZ = -Math.round(cfg.routeLength * 0.5);

        const fallenCount = 16;
        for (let i = 0; i < fallenCount; i++) {
          const frac = (i + 0.2 + Math.random() * 0.6) / (fallenCount + 0.6);
          const lz = -(42 + frac * (cfg.routeLength - 96));
          if (Math.abs(lz - bearZ) < 26) continue;
          const startLane = Math.floor(Math.random() * (laneCount - 1));
          const lanesBlocked = [startLane, startLane + 1];
          if (rampZones.some(r => lanesBlocked.includes(r.laneIdx) && Math.abs(r.z - lz) < 12)) continue;

          const lx = (activeLanes[startLane] + activeLanes[startLane + 1]) * 0.5;
          const ly = getRoadHeight(lz);
          const logLen = 5.4;

          const logGrp = new THREE.Group();
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, logLen, 10), logBarkMat);
          trunk.rotation.z = Math.PI / 2;
          trunk.position.y = 0.44;
          trunk.castShadow = true;
          const cutL = new THREE.Mesh(new THREE.CircleGeometry(0.41, 10), logEndMat);
          cutL.rotation.y = -Math.PI / 2;
          cutL.position.set(-logLen / 2 - 0.01, 0.44, 0);
          const cutR = new THREE.Mesh(new THREE.CircleGeometry(0.51, 10), logEndMat);
          cutR.rotation.y = Math.PI / 2;
          cutR.position.set(logLen / 2 + 0.01, 0.44, 0);
          const stub1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.95, 7), logBarkMat);
          stub1.position.set(-1.1, 0.82, 0.25);
          stub1.rotation.set(0.45, 0, 0.4);
          const stub2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.85, 7), logBarkMat);
          stub2.position.set(1.25, 0.78, -0.22);
          stub2.rotation.set(-0.4, 0, -0.35);
          const moss = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.55), mossMat);
          moss.position.set(-0.2, 0.86, 0.05);
          logGrp.add(trunk, cutL, cutR, stub1, stub2, moss);
          logGrp.position.set(lx, ly, lz);
          logGrp.rotation.x = getRoadSlope(lz);
          streetGroup.add(logGrp);

          state.fallenLogs.push({ x: lx, z: lz, halfW: logLen * 0.5 + 0.25, lanes: lanesBlocked });
        }

        // Stylized 3D Grizzly Bear walking across the trail halfway down!
        const bearGrp = new THREE.Group();
        const bearFur = makeStylizedMat(0x5c3a21, 0.86, 0.02);
        const bearDark = makeStylizedMat(0x3b2314, 0.88, 0.02);
        const bearSnout = makeStylizedMat(0xa67c52, 0.82, 0.02);
        const bearNoseMat = makeMat(0x0f172a, 0.25, 0.2);

        const bBody = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 1), bearFur);
        bBody.scale.set(0.92, 0.88, 1.38);
        bBody.position.set(0, 1.02, 0);
        bBody.castShadow = true;

        const bHump = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 1), bearFur);
        bHump.position.set(0, 1.32, 0.38);

        const bHead = new THREE.Group();
        bHead.position.set(0, 1.28, 1.02);
        const bSkull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.44, 1), bearFur);
        bSkull.castShadow = true;
        const bMuzzle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.34), bearSnout);
        bMuzzle.position.set(0, -0.08, 0.36);
        const bNose = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.08), bearNoseMat);
        bNose.position.set(0, -0.02, 0.53);
        [-0.26, 0.26].forEach(ex => {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), bearDark);
          ear.position.set(ex, 0.34, -0.05);
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), bearNoseMat);
          eye.position.set(ex * 0.65, 0.08, 0.34);
          bHead.add(ear, eye);
        });
        bHead.add(bSkull, bMuzzle, bNose);

        const bTail = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), bearDark);
        bTail.position.set(0, 1.04, -1.04);

        const bLegs = [];
        [[-0.38, 0.56], [0.38, 0.56], [-0.38, -0.56], [0.38, -0.56]].forEach(([bx, bz]) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.78, 8), bearDark);
          leg.position.set(bx, 0.39, bz);
          leg.castShadow = true;
          bearGrp.add(leg);
          bLegs.push(leg);
        });

        bearGrp.add(bBody, bHump, bHead, bTail);
        bearGrp.scale.setScalar(1.18);
        const bearLane = Math.floor(Math.random() * laneCount);
        const bearX = activeLanes[bearLane];
        const bearY = getRoadHeight(bearZ);
        bearGrp.position.set(bearX, bearY, bearZ);
        bearGrp.rotation.y = 0; // Facing uphill (+Z) walking directly towards the player!
        streetGroup.add(bearGrp);

        state.trailBear = {
          group: bearGrp,
          head: bHead,
          legs: bLegs,
          laneIdx: bearLane,
          x: bearX,
          z: bearZ,
          speed: 2.6,
          warned: false
        };
      }

      // ---- VALLEY FINISH LINE & BIG CHEERING CROWD AT THE BOTTOM! ----
      const finishY = getRoadHeight(finishZ);

      const finishMat = new THREE.Mesh(
        new THREE.PlaneGeometry(halfW * 2, 2.6),
        new THREE.MeshBasicMaterial({
          map: getProceduralTexture('finish_banner', 1, 1),
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4
        })
      );
      finishMat.rotation.x = -Math.PI / 2;
      finishMat.position.set(0, finishY + 0.08, finishZ);
      streetGroup.add(finishMat);

      const archPoleMat = makeGlossyMat(0xdc2626, 0.35, 0.25);
      const poleOffset = halfW + 0.7;
      if (isJungle) {
        // Grand Ancient Mossy Stone Temple Ruins Formation as the Jungle Finish Line!
        const templeStone = makeStylizedMat(0x6b7280, 0.9, 0.04);
        const templeMoss = makeStylizedMat(0x166534, 0.9, 0.02);
        const templeVine = makeStylizedMat(0x14532d, 0.88, 0.02);
        [-(halfW + 1.4), halfW + 1.4].forEach(px => {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(3.0, 10.5, 3.0), templeStone);
          pillar.position.set(px, finishY + 5.2, finishZ);
          pillar.castShadow = true;
          const cap = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.2, 3.6), templeMoss);
          cap.position.set(px, finishY + 10.5, finishZ);
          streetGroup.add(pillar, cap);
        });
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 6.4, 2.4, 3.2), templeStone);
        lintel.position.set(0, finishY + 11.4, finishZ);
        lintel.castShadow = true;
        const mossTop = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 6.6, 0.65, 3.3), templeMoss);
        mossTop.position.set(0, finishY + 12.75, finishZ);
        streetGroup.add(lintel, mossTop);
        [-6.5, -2.0, 2.5, 6.8].forEach((vx, vi) => {
          const v = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.05, 2.4 + (vi % 2) * 1.1, 5), templeVine);
          v.position.set(vx, finishY + 9.2, finishZ + 1.4);
          streetGroup.add(v);
        });
        const bannerFront = new THREE.Mesh(
          new THREE.PlaneGeometry(poleOffset * 1.85, 1.75),
          new THREE.MeshBasicMaterial({
            map: getProceduralTexture('finish_banner', 1, 1),
            polygonOffset: true,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4
          })
        );
        bannerFront.position.set(0, finishY + 11.4, finishZ + 1.66);
        streetGroup.add(bannerFront);

        // ---- ANCIENT MAYAN TEMPLE RUINS & DENSE JUNGLE BACKDROP BEHIND THE FINISH LINE ----
        const templeDarkStone = makeStylizedMat(0x4b5563, 0.92, 0.04);
        // 1. Grand Pyramid Ruins GLB rising behind the podium clearing (procedural tiers fallback if offline/missing)
        const pyrZ = finishZ - 42;
        const pyrGrp = new THREE.Group();
        const tiers = [
          { w: 28, h: 4.2, d: 22, y: 2.1 },
          { w: 22, h: 4.0, d: 17, y: 6.1 },
          { w: 16, h: 3.8, d: 13, y: 9.9 },
          { w: 10.5, h: 3.4, d: 9, y: 13.4 }
        ];
        tiers.forEach((tr, ti) => {
          const blk = new THREE.Mesh(new THREE.BoxGeometry(tr.w, tr.h, tr.d), ti % 2 === 0 ? templeStone : templeDarkStone);
          blk.position.y = tr.y;
          blk.castShadow = true;
          const mTrim = new THREE.Mesh(new THREE.BoxGeometry(tr.w + 0.3, 0.45, tr.d + 0.3), templeMoss);
          mTrim.position.y = tr.y + tr.h * 0.5;
          pyrGrp.add(blk, mTrim);
        });
        const sanctuary = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.4, 6.2), templeStone);
        sanctuary.position.y = 17.3;
        const sanctRoof = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.0, 7.0), templeMoss);
        sanctRoof.position.y = 19.7;
        const doorway = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.0, 0.4), makeMat(0x111827, 0.95));
        doorway.position.set(0, 16.6, 3.05);
        const stairs = new THREE.Mesh(new THREE.BoxGeometry(5.2, 15.6, 1.6), templeDarkStone);
        stairs.position.set(0, 7.2, 9.2);
        stairs.rotation.x = -0.46;
        pyrGrp.add(sanctuary, sanctRoof, doorway, stairs);
        pyrGrp.position.set(0, finishY, pyrZ);
        tryAttachGlb(pyrGrp, 'pyramid ruins', 19.0, 0, -0.05, false);
        streetGroup.add(pyrGrp);

        // 2. Dense towering rainforest backdrop surrounding & framing the pyramid ruins behind the finish line!
        if (state._createJungleCanopyTree3D && state._createPalmTree3D) {
          for (let bi = 0; bi < 44; bi++) {
            const bx = -46 + (bi % 11) * 9.2 + ((bi * 7) % 5) - 2;
            const row = Math.floor(bi / 11);
            const bz = finishZ - 17 - row * 12.5 - ((bi * 3) % 5);
            // Keep the immediate podium clearing open in front of the ruins
            if (Math.abs(bx) < 12.5 && bz > finishZ - 26) continue;
            // Keep the sculpted pyramid ruins footprint clear of clipping trees
            if (Math.abs(bx) < 21.5 && bz <= finishZ - 22 && bz >= finishZ - 62) continue;
            const bTree = state._createJungleCanopyTree3D(bi + 19, 7.4 + (bi % 4) * 0.9);
            bTree.position.set(bx, finishY - 0.3, bz);
            streetGroup.add(bTree);
          }
        }
      } else {
        [-poleOffset, poleOffset].forEach(px => {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.2, 12), archPoleMat);
          pole.position.set(px, finishY + 3.1, finishZ);
          pole.castShadow = true;
          const finial = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), makeGlossyMat(0xfacc15, 0.2, 0.6));
          finial.position.set(px, finishY + 6.3, finishZ);
          streetGroup.add(pole, finial);
        });
        const bannerBoard = new THREE.Mesh(new THREE.BoxGeometry(poleOffset * 2 + 0.4, 2.0, 0.38), makeMat(0x1e293b, 0.6));
        bannerBoard.position.set(0, finishY + 5.2, finishZ);
        const bannerFront = new THREE.Mesh(
          new THREE.PlaneGeometry(poleOffset * 2, 1.8),
          new THREE.MeshBasicMaterial({
            map: getProceduralTexture('finish_banner', 1, 1),
            polygonOffset: true,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4
          })
        );
        bannerFront.position.set(0, finishY + 5.2, finishZ + 0.28);
        streetGroup.add(bannerBoard, bannerFront);
      }

      const star = createUprightGoldStar();
      star.position.set(0, finishY + 2.55, finishZ - 1.2);
      streetGroup.add(star);
      state.schoolStar = star;

      [-(halfW + 1.3), halfW + 1.3].forEach(bx => {
        for (let bz = finishZ + 14; bz >= finishZ - 12; bz -= 4.5) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 4.2), makeMat(0xf8fafc, 0.65));
          rail.position.set(bx, finishY + 0.65, bz);
          streetGroup.add(rail);
        }
      });

      const crowdHairStyles = ['short', 'spiky', 'ponytail', 'buns', 'curly', 'bob'];
      const crowdHairCols = [0x5a351a, 0xeab308, 0x9a3412, 0x1e293b, 0x7c2d12, 0xec4899];
      const crowdShirts = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x06b6d4, 0xf97316];

      // ---- 3 AI MOUNTAIN BIKE COMPETITORS (The other 3 characters!) ----
      if (isRace) {
        const playerHair = getEquippedHair();
        const altHairPool = [
          { style: 'spiky', color: 0xfacc15 },
          { style: 'ponytail', color: 0x9a3412 },
          { style: 'buns', color: 0x1e293b },
          { style: 'bob', color: 0xec4899 },
          { style: 'curly', color: 0x7c2d12 }
        ].filter(h => h.style !== playerHair.style || h.color !== playerHair.color);

        // The other 3 characters (everyone except the chosen player!) are the 3 AI Racers!
        const otherRacers = getOtherCharacters();
        const aiTiers = [
          { difficulty: 'expert', label: 'Expert', targetTime: isCanyon ? 38.1 : 40.0, laneIdx: 3 },
          { difficulty: 'medium', label: 'Medium', targetTime: isCanyon ? 45.0 : 47.0, laneIdx: 1 },
          { difficulty: 'medium', label: 'Medium', targetTime: isCanyon ? 41.5 : 43.5, laneIdx: 4 }
        ];
        const aiSpecs = otherRacers.map((ch, i) => ({
          charId: ch.id,
          name: `${ch.name} (${aiTiers[i].label})`,
          difficulty: aiTiers[i].difficulty,
          targetTime: aiTiers[i].targetTime,
          laneIdx: aiTiers[i].laneIdx,
          bikeColor: ch.bikeColor,
          bikeAccent: ch.bikeAccent,
          shirtColor: ch.shirtColor,
          pantsColor: ch.pantsColor,
          skinColor: ch.skinColor,
          hair: ch.hair,
          bagColor: ch.bagColor,
          helmet: ch.helmet
        }));
        aiSpecs.forEach((sp, idx) => {
          const aiRigGrp = new THREE.Group();
          const aiBikeSpec = { id: 'mountain_pro', color: sp.bikeColor, accent: sp.bikeAccent, isMountain: true };
          const aiBike = createBicycle3D(aiBikeSpec);
          const aiRider = createStudentCharacter(true, true, sp.hair, sp.bagColor, sp.bikeAccent, sp.helmet, sp.skinColor);
          aiRider.shirtMat.color.setHex(sp.shirtColor);
          if (sp.pantsColor && aiRider.pantsMat) aiRider.pantsMat.color.setHex(sp.pantsColor);
          poseRiderOnBike(aiRider, aiBikeSpec);
          aiRigGrp.add(aiBike.group, aiRider.group);
          const startX = activeLanes[sp.laneIdx];
          const startZ = 4;
          const startY = getRoadHeight(startZ);
          aiRigGrp.position.set(startX, startY, startZ);
          streetGroup.add(aiRigGrp);
          state.aiRacers.push({
            name: sp.name,
            difficulty: sp.difficulty,
            targetTime: sp.targetTime,
            baseSpeed: (cfg.routeLength + 4 + (isCanyon ? 5.6 : 5.0)) / sp.targetTime,
            speed: 14.0,
            laneIdx: sp.laneIdx,
            x: startX,
            y: startY,
            z: startZ,
            velY: 0,
            airborne: false,
            rotX: 0,
            rotY: 0,
            rotZ: 0,
            stunTimer: 0,
            invulnTimer: 0,
            laneCooldown: 0,
            phase: idx * 2.1,
            finished: false,
            finishTime: null,
            usedRamps: new Set(),
            spec: sp,
            rig: { group: aiRigGrp, bike: aiBike, rider: aiRider }
          });
        });
      }

      // ---- PLAYER MOUNTAIN BIKE RIG AT THE 165m SUMMIT ----
      const rigGroup = new THREE.Group();
      const mtbSpec = BIKE_CATALOG.find(b => b.id === 'mountain_pro') || getEquippedBike();
      const bike = createBicycle3D(mtbSpec);
      const eqBag = getEquippedBag();
      const selCharMtn = getSelectedCharacter();
      const rider = createStudentCharacter(true, true, selCharMtn.hair || getEquippedHair(), eqBag.color, eqBag.accent, getEquippedHelmet(), selCharMtn.skinColor);
      rider.shirtMat.color.setHex(selCharMtn.shirtColor);
      if (rider.pantsMat) rider.pantsMat.color.setHex(selCharMtn.pantsColor);
      poseRiderOnBike(rider, mtbSpec);
      const backpackPup = createBackpackPuppy3D(false, isJungle);
      rider.backpack.add(backpackPup.group);
      upgradeBikeBackpackAndPuppy(rider, backpackPup, eqBag, false, isJungle);
      rigGroup.add(bike.group, rider.group);
      streetGroup.add(rigGroup);
      state.bikeRig = { group: rigGroup, bike, rider, backpackPup };
      state.bikeShadow = null;

      state.bikeLane = 2;
      state.bikeX = activeLanes[state.bikeLane];
      state.bikeZ = 4;
      state.bikeY = getRoadHeight(state.bikeZ);
      state.bikeVelY = 0;
      state.bikeSpeed = 14.4;
      state.fromRampJump = false;
      state.landingGraceTimer = 0;
      state.roofBounceWindow = 0;
      state.roofBounceCooldown = 0;
      state.stunTimer = 0;
      state.invulnTimer = 0;
      state.slowTimer = 0;
      state.pedalBoostTimer = 0;

      // Preload all 4 character GLBs in the background during the race so the finish podium renders instantly with zero pop-in!
      if (isRace) {
        CHARACTER_CATALOG.forEach(c => loadGlbAsset(c.id));
      }
    }

    function makePodiumPlaceTex(label, bgHex, txtHex) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 160;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 256, 160);
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, 236, 140);
      ctx.fillStyle = txtHex;
      ctx.font = '900 92px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(15, 23, 42, 0.45)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 4;
      ctx.fillText(label, 128, 86);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    function buildRacePodium3D(finishY, finishZ, standings) {
      const podiumGroup = new THREE.Group();
      const pZ = finishZ - 6.0;
      podiumGroup.position.set(0, finishY, pZ);

      // Podium base platform
      const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.22, 3.6), makeMat(0x1e293b, 0.6, 0.15));
      baseDeck.position.y = 0.11;
      podiumGroup.add(baseDeck);

      const stepConfigs = [
        { place: 1, label: '1st', badgeBg: '#ca8a04', badgeTxt: '#ffffff', x:  0.0,  h: 1.55, col: 0xfacc15, trim: 0xfef08a },
        { place: 2, label: '2nd', badgeBg: '#475569', badgeTxt: '#ffffff', x: -2.25, h: 1.08, col: 0xcbd5e1, trim: 0xf8fafc },
        { place: 3, label: '3rd', badgeBg: '#9a3412', badgeTxt: '#ffffff', x:  2.25, h: 0.74, col: 0xd97706, trim: 0xfdba74 }
      ];

      const podiumRiders = [];
      stepConfigs.forEach((sc, idx) => {
        const block = new THREE.Mesh(
          new THREE.BoxGeometry(2.05, sc.h, 2.0),
          makeGlossyMat(sc.col, 0.3, 0.45)
        );
        block.position.set(sc.x, 0.22 + sc.h / 2, 0);
        block.castShadow = true;
        const topTrim = new THREE.Mesh(
          new THREE.BoxGeometry(2.14, 0.12, 2.08),
          makeGlossyMat(sc.trim, 0.22, 0.55)
        );
        topTrim.position.set(sc.x, 0.22 + sc.h + 0.04, 0);
        // Crisp bold 1st / 2nd / 3rd front plaque on each podium step!
        const plaqueH = Math.min(sc.h * 0.68, 0.88);
        const plaqueW = plaqueH * 1.55;
        const plaque = new THREE.Mesh(
          new THREE.PlaneGeometry(plaqueW, plaqueH),
          new THREE.MeshBasicMaterial({ map: makePodiumPlaceTex(sc.label, sc.badgeBg, sc.badgeTxt) })
        );
        plaque.position.set(sc.x, 0.22 + sc.h * 0.52, 1.02);
        podiumGroup.add(block, topTrim, plaque);

        const entry = standings[idx];
        if (entry) {
          let charObj;
          if (entry.isPlayer) {
            const eqBag = getEquippedBag();
            charObj = createStudentCharacter(false, false, getEquippedHair(), eqBag.color, eqBag.accent, null);
          } else {
            const sp = entry.spec;
            charObj = createStudentCharacter(false, false, sp.hair, sp.bagColor, sp.bikeAccent, null);
            charObj.shirtMat.color.setHex(sp.shirtColor);
            if (sp.pantsColor && charObj.pantsMat) charObj.pantsMat.color.setHex(sp.pantsColor);
          }
          const standY = 0.22 + sc.h + 0.1;
          charObj.group.position.set(sc.x, standY, 0);
          charObj.group.rotation.y = 0; // Facing camera (+Z)
          const charGlbId = entry.isPlayer ? getSelectedCharacter().id : ((entry.spec && entry.spec.charId) || 'boy2');
          // Hide blocky placeholder immediately so there is NEVER a low-detail flash while the preloaded GLB attaches!
          if (AVAILABLE_GLB_MODELS[charGlbId]) {
            charObj.group.children.forEach(ch => { ch.visible = false; });
          }
          podiumGroup.add(charObj.group);
          const riderEntry = { char: charObj, baseY: standY, phase: idx * 1.4, isPlayer: entry.isPlayer, glbMixer: null };
          podiumRiders.push(riderEntry);

          // Attach each podium character's preloaded 3D .glb directly (all 3 are distinct .glbs -> instant 0ms render!)
          loadGlbAsset(charGlbId).then(gltf => {
            if (!gltf || !gltf.scene || !charObj || !charObj.group) return;
            const pModel = gltf.scene;
            if (pModel.parent) pModel.parent.remove(pModel);
            pModel.position.set(0, 0, 0);
            pModel.rotation.set(0, 0, 0);
            pModel.scale.set(1, 1, 1);
            pModel.updateMatrixWorld(true);
            const box = new THREE.Box3().setFromObject(pModel);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);
            const scale = (entry.isPlayer ? 1.72 : 1.68) / Math.max(0.001, size.y);
            pModel.scale.setScalar(scale);
            pModel.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
            normalizeCharacterGlbMaterials(pModel);
            charObj.group.children.forEach(ch => { ch.visible = false; });
            charObj.group.add(pModel);
            if (gltf.animations && gltf.animations.length > 0) {
              const pMixer = new THREE.AnimationMixer(pModel);
              const rawCheer = gltf.animations.find(a => /cheer/i.test(a.name)) || gltf.animations[0];
              const cheerClip = rawCheer.clone();
              cheerClip.tracks.forEach(tr => {
                if (/\.position$/i.test(tr.name) && /hips|root/i.test(tr.name)) {
                  const vals = tr.values;
                  const bx = vals[0], bz = vals[2];
                  for (let vi = 0; vi < vals.length; vi += 3) { vals[vi] = bx; vals[vi + 2] = bz; }
                }
              });
              const act = pMixer.clipAction(cheerClip);
              act.time = (idx * 0.55) % Math.max(0.5, cheerClip.duration || 1);
              act.play();
              riderEntry.glbMixer = pMixer;
            }
          });
        }
      });

      // Cute sculpted puppy.glb excitedly running around the podium!
      const podiumPup = createCutePuppy3D();
      podiumPup.group.position.set(0, 0.05, 3.1);
      podiumGroup.add(podiumPup.group);
      loadGlbAsset('puppy').then(gltf => {
        if (!gltf || !gltf.scene || !podiumPup || !podiumPup.group) return;
        const pModel = gltf.scene.clone(true);
        const box = new THREE.Box3().setFromObject(pModel);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const scale = 0.86 / Math.max(0.001, size.y);
        pModel.scale.setScalar(scale);
        pModel.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
        podiumPup.glbUniforms = [];
        pModel.traverse(obj => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.geometry && obj.geometry.attributes && obj.geometry.attributes.tangent) {
              obj.geometry.deleteAttribute('tangent');
            }
            if (obj.material) {
              const pupUniforms = { uTime: { value: 0 }, uMove: { value: 1.0 }, uWagSpeed: { value: 18.0 } };
              podiumPup.glbUniforms.push(pupUniforms);
              const fixMat = mat => {
                const safeMap = mat.map ? bakeSafeGlbTexture(mat.map, 512) : null;
                const opts = {
                  map: safeMap,
                  color: safeMap ? 0xffffff : (mat.color || 0xffffff),
                  roughness: 0.78,
                  metalness: 0.04,
                  side: THREE.DoubleSide
                };
                if (mat.normalMap && !IS_MOBILE_GPU) {
                  opts.normalMap = mat.normalMap;
                  opts.normalScale = new THREE.Vector2(1.15, 1.15);
                }
                const newMat = new THREE.MeshStandardMaterial(opts);
                newMat.customProgramCacheKey = () => 'podium_puppy_trot_v1';
                newMat.onBeforeCompile = shader => {
                  shader.uniforms.uTime = pupUniforms.uTime;
                  shader.uniforms.uMove = pupUniforms.uMove;
                  shader.uniforms.uWagSpeed = pupUniforms.uWagSpeed;
                  shader.vertexShader = 'uniform float uTime;\nuniform float uMove;\nuniform float uWagSpeed;\n' + shader.vertexShader;
                  shader.vertexShader = shader.vertexShader.replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    float pawMask = smoothstep(0.32, 0.02, position.y);
                    float diagPhase = (position.x * position.z >= 0.0) ? 0.0 : 3.14159;
                    float strideSin = sin(uTime * 16.0 + diagPhase);
                    float strideLift = max(0.0, cos(uTime * 16.0 + diagPhase));
                    transformed.x += strideSin * 0.11 * pawMask * uMove;
                    transformed.y += strideLift * 0.055 * pawMask * uMove;
                    float tailX = smoothstep(-0.18, -0.34, position.x);
                    float tailY = smoothstep(0.28, 0.42, position.y);
                    float tailZ = smoothstep(0.14, 0.05, abs(position.z));
                    float tailMask = tailX * tailY * tailZ;
                    transformed.z += sin(uTime * uWagSpeed) * 0.12 * tailMask;`
                  );
                };
                return newMat;
              };
              obj.material = Array.isArray(obj.material) ? obj.material.map(fixMat) : fixMat(obj.material);
            }
          }
        });
        podiumPup.group.children.forEach(ch => { ch.visible = false; });
        podiumPup.group.add(pModel);
        podiumPup.glbModel = pModel;
        podiumPup.glbBaseY = pModel.position.y;
      });

      streetGroup.add(podiumGroup);
      state.podiumScene = {
        group: podiumGroup,
        centerX: 0,
        centerY: finishY,
        centerZ: pZ,
        riders: podiumRiders,
        puppy: podiumPup
      };
    }

    // =========================================================================
    // 7. INPUT HANDLING
    // =========================================================================
    const keys = {};
    const joy = { active: false, pointerId: null, dx: 0, dy: 0 };
    const houseDrag = { active: false, pointerId: null, startX: 0, startY: 0, dx: 0, dy: 0 };
    const houseTarget = { active: false, x: 0, z: 0, mesh: null };
    const streetSwipe = { pointerId: null, startX: 0, swiped: false };
    const pedalTouch = { pointerId: null, startX: 0, swiped: false };

    window.addEventListener('keydown', e => {
      keys[e.code] = true;
      if (state.mode === 'street') {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') shiftBikeLane(-1);
        if (e.code === 'ArrowRight' || e.code === 'KeyD') shiftBikeLane(1);
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          state.pedaling = true;
          state.pedalBoostTimer = 0.25;
        }
      }
      if (e.code === 'Escape' && (state.mode === 'house' || state.mode === 'street')) {
        togglePause(true);
      }
    });

    window.addEventListener('keyup', e => {
      keys[e.code] = false;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        state.pedaling = false;
      }
    });

    function shiftBikeLane(delta) {
      if (state.mode !== 'street' || state.stunTimer > 0) return;
      hideFingerHints('road');
      const maxLane = getActiveLanes().length - 1;
      state.bikeLane = Math.max(0, Math.min(maxLane, state.bikeLane + delta));
    }

    ui.joystickZone.addEventListener('pointerdown', e => {
      e.stopPropagation();
      audio.unlock();
      hideFingerHints('house');
      joy.active = true;
      joy.pointerId = e.pointerId;
      ui.joystickZone.setPointerCapture(e.pointerId);
      updateJoystickFromEvent(e);
    });

    ui.joystickZone.addEventListener('pointermove', e => {
      if (!joy.active || e.pointerId !== joy.pointerId) return;
      updateJoystickFromEvent(e);
    });

    function releaseJoystick(e) {
      if (e.pointerId !== joy.pointerId) return;
      joy.active = false;
      joy.pointerId = null;
      joy.dx = 0;
      joy.dy = 0;
      ui.joystickKnob.style.transform = 'translate(0px, 0px)';
    }
    ui.joystickZone.addEventListener('pointerup', releaseJoystick);
    ui.joystickZone.addEventListener('pointercancel', releaseJoystick);

    function updateJoystickFromEvent(e) {
      const rect = ui.joystickZone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const maxR = 36;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      joy.dx = dx / maxR;
      joy.dy = dy / maxR;
      ui.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    }

    const houseRaycaster = new THREE.Raycaster();
    const houseFloorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const houseHitPt = new THREE.Vector3();
    function setHouseWalkTargetFromPointer(clientX, clientY) {
      hideFingerHints('house');
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      houseRaycaster.setFromCamera(ndc, camera);
      if (!houseRaycaster.ray.intersectPlane(houseFloorPlane, houseHitPt)) return;

      const frontOpen = Object.values(state.tasks).every(Boolean);
      const tx = Math.max(-5.5, Math.min(5.5, houseHitPt.x));
      const tz = Math.max(-5.5, Math.min(frontOpen ? 6.4 : 5.32, houseHitPt.z));

      let gx = tx, gz = tz;
      if (isCollidingHouse(gx, gz, 0.44)) {
        // Snap touched spot inside furniture/wall to the nearest clear walkable tile
        let found = false;
        for (let rad = 0.28; rad <= 2.2 && !found; rad += 0.28) {
          for (let ai = 0; ai < 12; ai++) {
            const ang = (ai / 12) * Math.PI * 2;
            const cx = tx + Math.cos(ang) * rad;
            const cz = tz + Math.sin(ang) * rad;
            if (!isCollidingHouse(cx, cz, 0.44)) {
              gx = cx; gz = cz; found = true; break;
            }
          }
        }
        if (!found) return;
      }
      houseTarget.active = true;
      houseTarget.x = gx;
      houseTarget.z = gz;
      if (houseTarget.mesh) {
        houseTarget.mesh.position.set(gx, 0.082, gz);
        houseTarget.mesh.visible = true;
      }
    }

    renderer.domElement.addEventListener('pointerdown', e => {
      audio.unlock();
      if (state.mode === 'house') {
        houseDrag.active = true;
        houseDrag.pointerId = e.pointerId;
        houseDrag.startX = e.clientX;
        houseDrag.startY = e.clientY;
        setHouseWalkTargetFromPointer(e.clientX, e.clientY);
      } else if (state.mode === 'street' && streetSwipe.pointerId === null) {
        streetSwipe.pointerId = e.pointerId;
        streetSwipe.startX = e.clientX;
        streetSwipe.swiped = false;
      }
    });

    window.addEventListener('pointermove', e => {
      if (state.mode === 'house' && houseDrag.active && e.pointerId === houseDrag.pointerId) {
        setHouseWalkTargetFromPointer(e.clientX, e.clientY);
      }
      if (state.mode === 'street' && e.pointerId === streetSwipe.pointerId && !streetSwipe.swiped) {
        const diff = e.clientX - streetSwipe.startX;
        if (Math.abs(diff) > 38) {
          shiftBikeLane(diff > 0 ? 1 : -1);
          streetSwipe.swiped = true;
        }
      }
    });

    function clearPointer(e) {
      if (e.pointerId === houseDrag.pointerId) {
        houseDrag.active = false;
        houseDrag.pointerId = null;
        houseDrag.dx = 0;
        houseDrag.dy = 0;
      }
      if (e.pointerId === streetSwipe.pointerId) {
        streetSwipe.pointerId = null;
        streetSwipe.swiped = false;
      }
    }
    window.addEventListener('pointerup', clearPointer);
    window.addEventListener('pointercancel', clearPointer);

    ui.btnLeft.addEventListener('pointerdown', e => { e.stopPropagation(); audio.unlock(); shiftBikeLane(-1); });
    ui.btnRight.addEventListener('pointerdown', e => { e.stopPropagation(); audio.unlock(); shiftBikeLane(1); });

    ui.btnPedal.addEventListener('pointerdown', e => {
      e.stopPropagation();
      audio.unlock();
      pedalTouch.pointerId = e.pointerId;
      pedalTouch.startX = e.clientX;
      pedalTouch.swiped = false;
      ui.btnPedal.setPointerCapture(e.pointerId);
      state.pedaling = true;
      state.pedalBoostTimer = 0.25;
      ui.btnPedal.classList.add('active');
      audio.pedal();
    });

    ui.btnPedal.addEventListener('pointermove', e => {
      if (e.pointerId !== pedalTouch.pointerId || pedalTouch.swiped) return;
      const diff = e.clientX - pedalTouch.startX;
      if (Math.abs(diff) > 38) {
        shiftBikeLane(diff > 0 ? 1 : -1);
        pedalTouch.swiped = true;
      }
    });

    function releasePedal(e) {
      if (e.pointerId !== pedalTouch.pointerId) return;
      pedalTouch.pointerId = null;
      pedalTouch.swiped = false;
      state.pedaling = false;
      ui.btnPedal.classList.remove('active');
    }
    ui.btnPedal.addEventListener('pointerup', releasePedal);
    ui.btnPedal.addEventListener('pointercancel', releasePedal);

    // =========================================================================
    // 8. UI FLOW: LEVEL SELECT, HALL OF FAME, SHOP, PAUSE, TOAST & RESULTS
    // =========================================================================
    let toastTimer = null;
    function showToast(msg, dur = 1800) {
      ui.toast.textContent = msg;
      ui.toast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => ui.toast.classList.remove('show'), dur);
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.ceil(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function formatStopwatch(sec) {
      const clamped = Math.max(0, sec);
      const m = Math.floor(clamped / 60);
      const r = (clamped % 60).toFixed(1).padStart(4, '0');
      return `${String(m).padStart(2, '0')}:${r}`;
    }

    function formatRunDuration(sec) {
      const clamped = Math.max(0.1, sec);
      return `${clamped.toFixed(1)}s`;
    }

    function updateMusicButtons() {
      const label = saveData.musicOn ? '🔊 Music' : '🔇 Muted';
      ui.btnMusicToggle.textContent = label;
      ui.btnPauseMusic.textContent = label;
    }

    function updateTaskChipsUI() {
      const chips = ui.houseTasks.querySelectorAll('.task-chip');
      chips.forEach(ch => {
        const k = ch.getAttribute('data-task');
        if (k === 'bag') {
          ch.textContent = state.puppyStolenKind === 'shoe' ? '👟 Shoe' : '🎒 Bag';
        }
        ch.classList.toggle('done', !!state.tasks[k]);
      });
    }

    let selectedDifficulty = 'school';

    function renderMenuLevels() {
      ui.menuStars.textContent = saveData.stars;
      ui.shopStars.textContent = saveData.stars;
      const levelsStarsEl = document.getElementById('levels-stars');
      if (levelsStarsEl) levelsStarsEl.textContent = saveData.stars;
      const diffStarsEl = document.getElementById('diff-stars');
      if (diffStarsEl) diffStarsEl.textContent = saveData.stars;
      const levelsTitleEl = document.getElementById('levels-title');
      if (levelsTitleEl) {
        levelsTitleEl.textContent =
          selectedDifficulty === 'race' ? '🏁 Race' : '🏫 School Run';
      }
      updateMusicButtons();
      ui.levelList.innerHTML = '';

      LEVELS.forEach((lv, idx) => {
        const inBucket =
          selectedDifficulty === 'race' ? !!lv.isMountain : (lv.id >= 1 && lv.id <= 10);
        if (!inBucket || lv.hiddenInSelection) return;

        const cleared = saveData.clearedLevels.includes(lv.id);
        const isLocked = isLevelLocked(lv);
        const needsPrev = !!(lv.requiresPrevLevel && !saveData.clearedLevels.includes(lv.requiresPrevLevel));
        const needsBike = !needsPrev && !!(lv.requiresBike && !saveData.ownedBikes.includes(lv.requiresBike));
        const btn = document.createElement('button');
        btn.className =
          'level-btn' +
          (cleared ? ' cleared' : '') +
          (lv.isSnow ? ' snow-level' : '') +
          (lv.isMountain ? ' mountain-level' : '') +
          (isLocked ? ' locked' : '');

        const best = saveData.bestTimes ? saveData.bestTimes[lv.id] : undefined;
        const prefix = lv.isJungle ? '🌴 ' : (lv.isCanyon ? '🏜️ ' : (lv.isMountainRace ? '🏁 ' : (lv.isMountain ? '🏔️ ' : (lv.isSnow ? `❄️ Lv ${lv.id}: ` : `Lv ${lv.id}: `))));
        const raceMedal = lv.isMountainRace
          ? ((saveData.raceBestMedals && saveData.raceBestMedals[lv.id]) || (lv.id === 12 ? saveData.raceBestMedal : 0))
          : 0;
        const medalIcon = raceMedal
          ? (raceMedal === 1 ? '🥇' : (raceMedal === 2 ? '🥈' : '🥉'))
          : '';
        const reqBike = lv.requiresBike ? BIKE_CATALOG.find(b => b.id === lv.requiresBike) : null;
        const lockSub = needsPrev
          ? (lv.requiresPrevLevel === 11 ? 'Complete Time Trial' : `Complete Lv ${lv.requiresPrevLevel}`)
          : (needsBike && reqBike
            ? `Buy ${reqBike.name} (${reqBike.cost}⭐)`
            : `Beat ${lv.requiresTimeTrialUnder}s in Time Trial`);
        const lockDesc = needsPrev
          ? `Complete Level ${lv.requiresPrevLevel} to unlock!`
          : (needsBike && reqBike
            ? `Unlock by buying the ${reqBike.name} in the Shop!`
            : `Finish Mountain Time Trial under ${lv.requiresTimeTrialUnder}s to unlock!`);
        const rightHtml = isLocked
          ? `<div class="level-reward">🔒 Locked</div><div class="level-time" style="color:#fde047;">${lockSub}</div>`
          : lv.isMountain
            ? `<div class="level-reward">+${lv.rewardStars} ⭐</div><div class="level-time">${typeof best === 'number' ? `⚡ Best ${formatRunDuration(best)}` : (lv.isMountainRace ? '🏁 4-Rider Race' : '⏱ Time Trial')}</div>`
            : `<div class="level-reward">+${lv.rewardStars} ⭐</div><div class="level-time">${typeof best === 'number' ? `⚡ Best ${formatRunDuration(best)}` : `⏱ ${lv.timeLimit}s`}</div>`;

        btn.innerHTML = `
          <div class="level-left">
            <div class="level-name">
              <span>${prefix}${lv.name}${medalIcon ? ` ${medalIcon}` : ''}</span>
              ${cleared && !isLocked ? '<span style="color:#4ade80;">✓</span>' : ''}
            </div>
          </div>
          <div class="level-right">${rightHtml}</div>
        `;
        btn.addEventListener('click', () => {
          audio.unlock();
          if (isLocked) {
            audio.crash();
            if (needsPrev) {
              showToast(`Complete Level ${lv.requiresPrevLevel} first!`, 2200);
            } else if (needsBike) {
              currentShopTab = 'bikes';
              renderShop();
              ui.shopOverlay.classList.remove('hidden');
            } else {
              showToast(`Finish Mountain Time Trial under ${lv.requiresTimeTrialUnder}s to unlock!`, 2200);
            }
            return;
          }
          startLevel(idx);
        });
        ui.levelList.appendChild(btn);
      });
    }

    function renderHallOfFame() {
      ui.hofList.innerHTML = '';
      LEVELS.forEach(lv => {
        if (lv.hiddenInSelection) return;
        const best = saveData.bestTimes ? saveData.bestTimes[lv.id] : undefined;
        const bestChar = saveData.bestChars ? saveData.bestChars[lv.id] : undefined;
        const hasRec = typeof best === 'number' && isFinite(best);
        const row = document.createElement('div');
        row.className =
          'hof-row' +
          (lv.isSnow ? ' snow-row' : '') +
          (lv.isMountain ? ' mountain-row' : '') +
          (hasRec ? ' has-record' : '');

        const title = lv.isJungle
          ? `🌴 ${lv.name}`
          : (lv.isCanyon
            ? `🏜️ ${lv.name}`
            : (lv.isMountainRace
              ? `🏁 ${lv.name}`
              : (lv.isMountain ? `🏔️ ${lv.name}` : `${lv.isSnow ? '❄️ ' : ''}Lv ${lv.id}: ${lv.name}`)));
        const sub = lv.isJungle
          ? `6-Lane Jungle Race · ${lv.routeLength}m`
          : (lv.isCanyon
            ? `6-Lane Grand Canyon Race · ${lv.routeLength}m`
            : (lv.isMountainRace
              ? `6-Lane Mountain Race · ${lv.routeLength}m`
              : (lv.isMountain ? `Epic Downhill Time Trial · ${lv.routeLength}m` : `Limit: ${lv.timeLimit}s · ${lv.routeLength}m`)));

        row.innerHTML = `
          <div class="hof-level-info">
            <div class="hof-level-title">${title}</div>
            <div class="hof-level-sub">${sub}</div>
          </div>
          <div class="hof-right">
            ${hasRec && bestChar ? `<span class="hof-char-badge">${bestChar}</span>` : ''}
            <div class="hof-time-badge ${hasRec ? '' : 'empty'}">
              ${hasRec ? `⚡ ${formatRunDuration(best)}` : 'Not completed'}
            </div>
          </div>
        `;
        ui.hofList.appendChild(row);
      });
    }

    let currentShopTab = 'bikes';
    function renderShop() {
      ui.shopStars.textContent = saveData.stars;
      ui.tabBikes.className = 'btn ' + (currentShopTab === 'bikes' ? 'btn-primary' : 'btn-secondary');
      if (ui.tabHair) ui.tabHair.className = 'btn ' + (currentShopTab === 'hair' ? 'btn-primary' : 'btn-secondary');
      ui.tabBags.className = 'btn ' + (currentShopTab === 'bags' ? 'btn-primary' : 'btn-secondary');
      ui.tabHelmets.className = 'btn ' + (currentShopTab === 'helmets' ? 'btn-primary' : 'btn-secondary');
      ui.shopGrid.innerHTML = '';

      let items, owned, equipped, isFreeTab = false;
      if (currentShopTab === 'bikes') {
        items = BIKE_CATALOG;
        owned = saveData.ownedBikes;
        equipped = saveData.equippedBike;
      } else if (currentShopTab === 'hair') {
        items = HAIR_CATALOG;
        owned = saveData.ownedHair;
        equipped = saveData.equippedHair;
        isFreeTab = true;
      } else if (currentShopTab === 'bags') {
        items = BAG_CATALOG;
        owned = saveData.ownedBags;
        equipped = saveData.equippedBag;
      } else {
        items = HELMET_CATALOG;
        owned = saveData.ownedHelmets;
        equipped = saveData.equippedHelmet;
      }

      items.forEach(item => {
        const isOwned = isFreeTab || item.cost === 0 || owned.includes(item.id);
        const isEq = equipped === item.id;
        const card = document.createElement('div');
        card.className =
          'shop-item' +
          (isEq ? ' equipped' : '') +
          (item.isMountain ? ' special-mtb' : '');
        const statHtml = item.stat
          ? `<div class="shop-stat">${item.stat}</div>`
          : (isFreeTab ? `<div class="shop-stat">Free Style ✨</div>` : '');
        card.innerHTML = `
          <div class="shop-preview">${buildShopPreviewSVG(currentShopTab, item)}</div>
          <div class="shop-name">${item.name}</div>
          ${statHtml}
          <button class="btn shop-btn ${isEq ? 'btn-success' : (isOwned ? 'btn-primary' : 'btn-shop')}">
            ${isEq ? 'Equipped ✓' : (isOwned ? 'Equip' : `Buy · ${item.cost} ⭐`)}
          </button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          audio.unlock();
          if (isOwned) {
            if (!owned.includes(item.id)) owned.push(item.id);
            if (currentShopTab === 'bikes') saveData.equippedBike = item.id;
            else if (currentShopTab === 'hair') saveData.equippedHair = item.id;
            else if (currentShopTab === 'bags') saveData.equippedBag = item.id;
            else saveData.equippedHelmet = item.id;
            audio.pickup();
            persistSave();
            renderShop();
          } else if (saveData.stars >= item.cost) {
            saveData.stars -= item.cost;
            owned.push(item.id);
            if (currentShopTab === 'bikes') saveData.equippedBike = item.id;
            else if (currentShopTab === 'bags') saveData.equippedBag = item.id;
            else saveData.equippedHelmet = item.id;
            audio.win();
            persistSave();
            renderMenuLevels();
            renderShop();
            if (item.isMountain) {
              showToast('🏔️ Mountain Bike Bought! +30% Speed!', 2400);
            }
          } else {
            audio.crash();
          }
        });
        ui.shopGrid.appendChild(card);
      });
    }

    let houseFingerTimer = null;
    let roadFingerTimer = null;
    function hideFingerHints(which = 'both') {
      if (which === 'both' || which === 'house') {
        if (houseFingerTimer) { clearTimeout(houseFingerTimer); houseFingerTimer = null; }
        if (ui.houseFingerHint) ui.houseFingerHint.classList.add('hidden');
      }
      if (which === 'both' || which === 'road') {
        if (roadFingerTimer) { clearTimeout(roadFingerTimer); roadFingerTimer = null; }
        if (ui.roadFingerHint) ui.roadFingerHint.classList.add('hidden');
      }
    }
    function showHouseFingerHint() {
      hideFingerHints('both');
      if (ui.houseFingerHint) {
        ui.houseFingerHint.classList.remove('hidden');
        houseFingerTimer = setTimeout(() => hideFingerHints('house'), 7500);
      }
    }
    function showRoadFingerHint() {
      hideFingerHints('both');
      if (ui.roadFingerHint) {
        ui.roadFingerHint.classList.remove('hidden');
        roadFingerTimer = setTimeout(() => hideFingerHints('road'), 6500);
      }
    }

    function stopCelebrationEffects() {
      state.fireworksActive = false;
      clearFireworks();
      ui.resultOverlay.classList.remove('fireworks-mode');
      ui.resultOverlay.classList.remove('podium-mode');
    }

    function startLevel(idx) {
      stopCelebrationEffects();
      hideFingerHints('both');
      resetAllInputState();
      if (splashOverlayTimer) { clearTimeout(splashOverlayTimer); splashOverlayTimer = null; }
      if (splashOverlayEl) splashOverlayEl.classList.remove('active');

      const safeIdx = (typeof idx === 'number' && idx >= 0 && idx < LEVELS.length) ? idx : 0;
      state.levelIndex = safeIdx;
      const cfg = LEVELS[safeIdx];
      selectedDifficulty = cfg.isMountain ? 'race' : 'school';
      state.podiumScene = null;
      state.frontDoorOpenedSound = false;
      state.isMountain = !!cfg.isMountain;
      state.isMountainRace = !!cfg.isMountainRace;
      state.isCanyon = !!cfg.isCanyon;
      state.isJungle = !!cfg.isJungle;
      state.conceptA = !cfg.isMountain;
      state.cliffLaunched = false;
      state.riverLaunched = false;
      state.pupFloatT = 0;
      state.stunTimer = 0;
      state.invulnTimer = 0;
      state.slowTimer = 0;
      state.pedalBoostTimer = 0;
      camShakeTimer = 0;
      state.routeLength = cfg.routeLength;
      state.hillAmp = cfg.hillAmp;
      state.timeLeft = cfg.timeLimit;
      state.elapsedTime = 0;
      state.paused = false;
      state.pedaling = false;
      ui.btnPedal.classList.remove('active');

      ui.menuOverlay.classList.add('hidden');
      const charOverlayEl = document.getElementById('character-overlay');
      if (charOverlayEl) charOverlayEl.classList.add('hidden');
      const diffOverlayEl = document.getElementById('difficulty-overlay');
      if (diffOverlayEl) diffOverlayEl.classList.add('hidden');
      const levelsOverlayEl = document.getElementById('levels-overlay');
      if (levelsOverlayEl) levelsOverlayEl.classList.add('hidden');
      const settingsOverlayEl = document.getElementById('settings-overlay');
      if (settingsOverlayEl) settingsOverlayEl.classList.add('hidden');
      ui.hofOverlay.classList.add('hidden');
      ui.shopOverlay.classList.add('hidden');
      ui.pauseOverlay.classList.add('hidden');
      ui.resultOverlay.classList.add('hidden');
      ui.hud.classList.remove('hidden');

      if (cfg.isMountain) {
        state.mode = 'street';
        applyWeatherTheme(cfg.isJungle ? 'jungle' : (cfg.isCanyon ? 'canyon' : 'mountain'));
        snowParticles.visible = false;

        buildMountainWorld(cfg);
        houseGroup.visible = false;
        streetGroup.visible = true;

        ui.hudLevel.textContent = cfg.isJungle ? '🌴 1st/4' : (cfg.isCanyon ? '🏜️ 1st/4' : (cfg.isMountainRace ? '🏁 1st/4' : '🏔️ Mtn'));
        ui.hudTimer.textContent = formatStopwatch(0);
        ui.hudTimer.classList.remove('urgent');

        ui.progStartIcon.textContent = cfg.isJungle ? '🌴' : (cfg.isCanyon ? '🏜️' : (cfg.isMountainRace ? '🏁' : '🏔️'));
        ui.progEndIcon.textContent = '🏁';
        ui.streetProgFill.style.width = '0%';
        ui.streetDistLabel.textContent = `${cfg.routeLength}m`;

        ui.houseTasks.classList.add('hidden');
        ui.joystickZone.classList.add('hidden');
        ui.houseHint.classList.add('hidden');
        ui.streetProgWrap.classList.remove('hidden');
        ui.streetControls.classList.remove('hidden');

        camera.position.set(state.bikeX * 0.55, state.bikeY + 6.2, state.bikeZ + 9.4);
        camera.lookAt(state.bikeX * 0.35, state.bikeY - 1.5, state.bikeZ - 14);
        skyGroup.position.set(0, state.bikeY, state.bikeZ);

        audio.startMusic('mountain');
        showToast(
          cfg.isJungle
            ? '🌴 Jungle Race! Dodge dancing monkeys, giant angry gorilla & crocs!'
            : (cfg.isCanyon
              ? '🏜️ Grand Canyon Race! Dodge cacti & rocks — mega cliff jump ahead!'
              : (cfg.isMountainRace
                ? '🏁 Mountain Race! Beat the 3 AI riders to the valley podium!'
                : '🏔️ Mountain Time Trial! Finish under 50s to unlock Mountain Race!')),
          2700
        );
        return;
      }

      state.mode = 'house';
      applyWeatherTheme(cfg.isSnow ? 'snow' : 'sunny');
      snowParticles.visible = !!cfg.isSnow;

      clearGroup(streetGroup);
      buildHouseWorld(!!cfg.isSnow, cfg.id);
      houseGroup.visible = true;
      streetGroup.visible = false;

      ui.hudLevel.textContent = `Lv ${cfg.id}`;
      ui.hudTimer.textContent = formatTime(state.timeLeft);
      ui.hudTimer.classList.remove('urgent');

      ui.progStartIcon.textContent = '🚲';
      ui.progEndIcon.textContent = '🏫';

      ui.houseTasks.classList.remove('hidden');
      ui.joystickZone.classList.remove('hidden');
      ui.houseHint.classList.remove('hidden');
      ui.streetProgWrap.classList.add('hidden');
      ui.streetControls.classList.add('hidden');

      camera.position.set(0, 12.8, 13.5);
      camera.lookAt(0, 0.5, 0.5);
      skyGroup.position.set(0, 0, 0);

      if (new URLSearchParams(location.search).get('street') === '1') {
        enterStreetPhase();
        return;
      }

      if (cfg.id === 1 && !cfg.isMountain) {
        showHouseFingerHint();
      }
      audio.startMusic('house');
      if (state.puppyStolenKind) {
        const stolenWord = state.puppyStolenKind === 'shoe' ? 'shoe' : 'backpack';
        showToast(`🐶 Cheeky puppy grabbed your ${stolenWord}! Chase him!`, 2700);
      } else {
        showToast(`Lv ${cfg.id}: ${cfg.name} — Get Ready!`, 2200);
      }
    }

    function enterStreetPhase() {
      const cfg = LEVELS[state.levelIndex];
      state.mode = 'street';
      applyWeatherTheme(cfg.isSnow ? 'snow' : 'sunny');
      buildStreetWorld(cfg);

      houseGroup.visible = false;
      streetGroup.visible = true;

      ui.houseTasks.classList.add('hidden');
      ui.joystickZone.classList.add('hidden');
      ui.houseHint.classList.add('hidden');
      ui.streetProgWrap.classList.remove('hidden');
      ui.streetControls.classList.remove('hidden');

      if (cfg.id === 1 && !cfg.isMountain) {
        showRoadFingerHint();
      }
      audio.doorOpen();
      audio.startMusic('road');
      showToast(cfg.isSnow ? '❄️ Watch out for Snow Ploughs & Snowmen!' : '🚲 Pedal & Swipe to Sunnyvale School!', 2200);
    }

    function resetAllInputState() {
      if (joy.pointerId !== null && ui.joystickZone && ui.joystickZone.releasePointerCapture) {
        try { ui.joystickZone.releasePointerCapture(joy.pointerId); } catch (e) {}
      }
      joy.active = false;
      joy.pointerId = null;
      joy.dx = 0;
      joy.dy = 0;
      if (ui.joystickKnob) ui.joystickKnob.style.transform = 'translate(0px, 0px)';

      houseDrag.active = false;
      houseDrag.pointerId = null;
      houseDrag.dx = 0;
      houseDrag.dy = 0;

      houseTarget.active = false;
      if (houseTarget.mesh) houseTarget.mesh.visible = false;

      streetSwipe.pointerId = null;
      streetSwipe.swiped = false;

      if (pedalTouch.pointerId !== null && ui.btnPedal && ui.btnPedal.releasePointerCapture) {
        try { ui.btnPedal.releasePointerCapture(pedalTouch.pointerId); } catch (e) {}
      }
      pedalTouch.pointerId = null;
      pedalTouch.swiped = false;
      state.pedaling = false;
      if (ui.btnPedal) ui.btnPedal.classList.remove('active');

      Object.keys(keys).forEach(k => { keys[k] = false; });
    }

    function bindTapButton(el, handler) {
      if (!el) return;
      let touchStartX = 0;
      let touchStartY = 0;
      let trackingTouch = false;
      let lastFireAt = 0;
      const fire = e => {
        const now = performance.now();
        if (now - lastFireAt < 220) return;
        lastFireAt = now;
        if (e) e.stopPropagation();
        audio.unlock();
        handler();
      };
      el.addEventListener('touchstart', e => {
        if (!e.touches || !e.touches[0]) return;
        trackingTouch = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener('touchend', e => {
        if (!trackingTouch || !e.changedTouches || !e.changedTouches[0]) return;
        trackingTouch = false;
        const ct = e.changedTouches[0];
        if (Math.hypot(ct.clientX - touchStartX, ct.clientY - touchStartY) > 28) return;
        const rect = el.getBoundingClientRect();
        const pad = 16;
        if (ct.clientX >= rect.left - pad && ct.clientX <= rect.right + pad &&
            ct.clientY >= rect.top - pad && ct.clientY <= rect.bottom + pad) {
          if (e.cancelable) e.preventDefault();
          fire(e);
        }
      }, { passive: false });
      el.addEventListener('touchcancel', () => { trackingTouch = false; }, { passive: true });
      el.addEventListener('click', fire);
    }

    function togglePause(pauseIt) {
      if (pauseIt) {
        if (state.mode !== 'house' && state.mode !== 'street') return;
        resetAllInputState();
        state.prevMode = state.mode;
        state.mode = 'paused';
        ui.pauseOverlay.classList.remove('hidden');
        audio.stopMusic();
      } else {
        state.mode = state.prevMode;
        ui.pauseOverlay.classList.add('hidden');
        audio.startMusic(state.isMountain ? 'mountain' : (state.mode === 'street' ? 'road' : 'house'));
      }
    }

    function getNextSameModeLevel(levelIndex) {
      const cur = LEVELS[levelIndex];
      const next = LEVELS[levelIndex + 1];
      if (!cur || !next || next.hiddenInSelection) return null;
      if (!!next.isMountain !== !!cur.isMountain) return null;
      return next;
    }

    function finishLevel(won) {
      hideFingerHints('both');
      resetAllInputState();
      state.mode = 'result';
      state.lastRunWon = !!won;
      state.pedaling = false;
      ui.btnPedal.classList.remove('active');

      const cfg = LEVELS[state.levelIndex];
      const elapsedSec = cfg.isMountain
        ? Math.max(0.1, state.elapsedTime)
        : Math.max(0.1, cfg.timeLimit - state.timeLeft);

      let earned = 0;
      let isNewRecord = false;
      let racePlace = 1;
      let unlockedRaceNow = false;
      let unlockedNextNow = false;
      const nextSameLv = getNextSameModeLevel(state.levelIndex);
      const nextWasLocked = !!(nextSameLv && isLevelLocked(nextSameLv));

      if (won) {
        const hadRaceUnlocked = saveData.clearedLevels.includes(11);

        if (cfg.isMountainRace) {
          // Build final race standings (player + 3 AI competitors)
          const entries = [
            { name: 'You', isPlayer: true, time: elapsedSec, z: state.bikeZ }
          ];
          for (let i = 0; i < state.aiRacers.length; i++) {
            const ai = state.aiRacers[i];
            const estTime = ai.finished
              ? ai.finishTime
              : elapsedSec + Math.max(0.1, (ai.z - (-cfg.routeLength)) / Math.max(10, ai.baseSpeed));
            entries.push({ name: ai.name, isPlayer: false, time: estTime, z: ai.z, spec: ai.spec });
          }
          entries.sort((a, b) => a.time - b.time);
          racePlace = entries.findIndex(e => e.isPlayer) + 1;

          earned = cfg.rewardStars;
          if (racePlace <= 3) {
            if (!saveData.raceBestMedal || racePlace < saveData.raceBestMedal) {
              saveData.raceBestMedal = racePlace;
            }
            if (!saveData.raceBestMedals || typeof saveData.raceBestMedals !== 'object') {
              saveData.raceBestMedals = {};
            }
            const prevMedal = saveData.raceBestMedals[cfg.id];
            if (!prevMedal || racePlace < prevMedal) {
              saveData.raceBestMedals[cfg.id] = racePlace;
            }
          }

          // Hide bike rigs at finish & build the 3D Podium with cheering crowd & running puppy!
          if (state.bikeRig) state.bikeRig.group.visible = false;
          if (state.bikeShadow) state.bikeShadow.group.visible = false;
          state.aiRacers.forEach(ai => { ai.rig.group.visible = false; });

          const finishZ = -cfg.routeLength;
          const finishY = getRoadHeight(finishZ);
          if (racePlace <= 3) {
            buildRacePodium3D(finishY, finishZ, entries);
            ui.resultOverlay.classList.add('podium-mode');
            camera.position.set(0, finishY + 4.6, finishZ + 5.6);
            camera.lookAt(0, finishY + 3.6, finishZ - 6.0);
          }
        } else {
          earned = cfg.rewardStars;
        }

        saveData.stars += earned;
        if (!saveData.clearedLevels.includes(cfg.id)) {
          saveData.clearedLevels.push(cfg.id);
        }
        if (!saveData.bestTimes) saveData.bestTimes = {};
        if (!saveData.bestChars) saveData.bestChars = {};
        const prevBest = saveData.bestTimes[cfg.id];
        if (typeof prevBest !== 'number' || elapsedSec < prevBest) {
          saveData.bestTimes[cfg.id] = Number(elapsedSec.toFixed(1));
          saveData.bestChars[cfg.id] = getSelectedCharacter().name;
          isNewRecord = true;
        }
        if (cfg.id === 11 && !hadRaceUnlocked) {
          unlockedRaceNow = true;
        }
        if (nextWasLocked && nextSameLv && !isLevelLocked(nextSameLv)) {
          unlockedNextNow = true;
        }
        persistSave();
        audio.win();

        if (cfg.isMountainRace) {
          if (racePlace === 1) {
            ui.resultEmoji.textContent = '🏆';
            ui.resultTitle.textContent = '1st Place!';
            ui.resultMsg.textContent = 'Champion of the track! The crowd and your puppy are going wild!';
          } else if (racePlace === 2) {
            ui.resultEmoji.textContent = '🏁';
            ui.resultTitle.textContent = '2nd Place!';
            ui.resultMsg.textContent = 'Awesome podium finish! Your puppy is celebrating with the crowd!';
          } else if (racePlace === 3) {
            ui.resultEmoji.textContent = '🏁';
            ui.resultTitle.textContent = '3rd Place!';
            ui.resultMsg.textContent = 'You made the podium! The crowd and your puppy cheered you on!';
          } else {
            ui.resultEmoji.textContent = '🏁';
            ui.resultTitle.textContent = '4th Place — Nice Try!';
            ui.resultMsg.textContent = 'So close! Hit those dirt jumps to beat the other riders!';
          }
        } else if (cfg.isMountain) {
          ui.resultEmoji.textContent = unlockedRaceNow ? '🏁' : (isNewRecord ? '🎆' : '🏔️');
          ui.resultTitle.textContent = unlockedRaceNow
            ? 'Races Unlocked!'
            : (isNewRecord ? 'New Time Trial Record!' : 'Mountain Time Trial Complete!');
          ui.resultMsg.textContent = unlockedRaceNow
            ? 'Mountain Race & Grand Canyon Race are now unlocked!'
            : 'Great ride! Try Mountain Race or Grand Canyon Race next!';
        } else if (cfg.id === 10) {
          ui.resultEmoji.textContent = '🎓';
          ui.resultTitle.textContent = 'School Run Complete!';
          ui.resultMsg.textContent = 'All 10 School Run levels cleared! Try Race Mode next!';
        } else {
          ui.resultEmoji.textContent = (unlockedNextNow || isNewRecord) ? '🎆' : '🏆';
          ui.resultTitle.textContent = 'Made It On Time!';
          ui.resultMsg.textContent = unlockedNextNow && nextSameLv
            ? `Lv ${nextSameLv.id}: ${nextSameLv.name} is now unlocked!`
            : '';
        }

        if (isNewRecord || unlockedRaceNow || unlockedNextNow || cfg.id === 10 || (cfg.isMountainRace && racePlace <= 3)) {
          state.fireworksActive = true;
          state.fireworkSpawnTimer = 0.25;
          ui.resultOverlay.classList.add('fireworks-mode');
          const baseZ = -cfg.routeLength;
          const baseY = getRoadHeight(baseZ);
          spawnFireworkBurst(-5, baseY + 11.5, baseZ - 4);
          spawnFireworkBurst(5, baseY + 13.0, baseZ - 5);
          spawnFireworkBurst(0, baseY + 14.5, baseZ - 3);
        }
        if (ui.btnResShop) ui.btnResShop.classList.add('hidden');
      } else {
        audio.lose();

        const hasMountainBike = saveData.ownedBikes && saveData.ownedBikes.includes('mountain_pro');
        ui.resultEmoji.textContent = '⏰';
        ui.resultTitle.textContent = 'The School Bell Rang!';
        ui.resultMsg.textContent = hasMountainBike
          ? 'So close! Try again to beat the bell.'
          : 'So close! Try a faster bike from the Shop to beat the bell.';
        if (ui.btnResShop) ui.btnResShop.classList.toggle('hidden', !!hasMountainBike);
        triggerHaptic('warning');
      }

      if (won) {
        triggerHaptic('success');
      }

      ui.resNewRecord.classList.toggle('hidden', !isNewRecord && !unlockedRaceNow && !unlockedNextNow);
      if (unlockedRaceNow) {
        ui.resNewRecord.textContent = '🏁 Races Unlocked!';
      } else if (unlockedNextNow && nextSameLv) {
        ui.resNewRecord.textContent = nextSameLv.id === 6
          ? '❄️ Winter Unlocked: Lv 6!'
          : `🔓 Unlocked Lv ${nextSameLv.id}: ${nextSameLv.name}!`;
      } else {
        ui.resNewRecord.textContent = '🎆 New Course Record!';
      }
      ui.resRunTime.textContent = formatRunDuration(elapsedSec);
      if (cfg.isMountain) {
        ui.resTimeWrap.classList.add('hidden');
      } else {
        ui.resTimeWrap.classList.remove('hidden');
        ui.resTime.textContent = formatTime(state.timeLeft);
        ui.resTimeLbl.textContent = 'Time Left';
      }
      ui.resStars.textContent = won ? `+${earned} ⭐` : '0 ⭐';

      const nextLv = nextSameLv;
      const nextLocked = nextLv && isLevelLocked(nextLv);
      const showNext = won && !!nextLv && !nextLocked;
      ui.btnResNext.classList.toggle('hidden', !showNext);

      ui.resultMsg.classList.toggle('hidden', !ui.resultMsg.textContent);
      ui.resultOverlay.classList.remove('hidden');
      renderMenuLevels();
    }

    // =========================================================================
    // 9. iOS CAPACITOR NATIVE BRIDGE (HAPTICS, STATUS BAR & LIFECYCLE)
    // =========================================================================
    function triggerHaptic(kind = 'light') {
      try {
        const cap = window.Capacitor;
        const haptics = cap && cap.Plugins && cap.Plugins.Haptics;
        if (!haptics) return;
        if (kind === 'success') {
          haptics.notification({ type: 'SUCCESS' }).catch(() => {});
        } else if (kind === 'warning') {
          haptics.notification({ type: 'WARNING' }).catch(() => {});
        } else if (kind === 'heavy') {
          haptics.impact({ style: 'HEAVY' }).catch(() => {});
        } else if (kind === 'medium') {
          haptics.impact({ style: 'MEDIUM' }).catch(() => {});
        } else {
          haptics.impact({ style: 'LIGHT' }).catch(() => {});
        }
      } catch (err) {
        // Gracefully ignore when running in a standard web browser
      }
    }

    function initNativeIntegrations() {
      try {
        const cap = window.Capacitor;
        if (!cap || !cap.Plugins) return;
        if (cap.Plugins.StatusBar) {
          cap.Plugins.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
          cap.Plugins.StatusBar.hide().catch(() => {});
        }
        if (cap.Plugins.SplashScreen) {
          cap.Plugins.SplashScreen.hide().catch(() => {});
        }
        if (cap.Plugins.App && cap.Plugins.App.addListener) {
          cap.Plugins.App.addListener('appStateChange', ({ isActive }) => {
            if (!isActive) {
              persistSave();
              if (state.mode === 'house' || state.mode === 'street') {
                togglePause(true);
              } else {
                audio.stopMusic();
              }
            } else if (state.mode !== 'paused' && saveData.musicOn) {
              audio.startMusic();
            }
          });
        }
      } catch (err) {
        // Web mode fallback
      }
    }
    initNativeIntegrations();

    // Prevent iOS Safari pinch-zoom and accidental double-tap zoom on canvas
    document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
    document.addEventListener('gesturechange', e => e.preventDefault(), { passive: false });
    function handleGestureUnlock(e) {
      if (e && e.target && e.target.closest && e.target.closest('#btn-music-toggle, #btn-pause-music')) return;
      audio.unlock();
    }
    document.addEventListener('touchstart', handleGestureUnlock, { capture: true, passive: true });
    document.addEventListener('pointerdown', handleGestureUnlock, { capture: true, passive: true });
    document.addEventListener('click', handleGestureUnlock, { capture: true, passive: true });
    document.addEventListener('keydown', handleGestureUnlock);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (state.mode === 'house' || state.mode === 'street') {
          togglePause(true);
        } else {
          audio.stopMusic();
        }
      } else if (state.mode !== 'paused' && saveData.musicOn) {
        audio.startMusic();
      }
    });

    // =========================================================================
    // 10. MENU, SHOP, HALL OF FAME, SETTINGS, PAUSE & RESULT BUTTONS
    // =========================================================================
    function toggleMusicSetting() {
      saveData.musicOn = !saveData.musicOn;
      persistSave();
      updateMusicButtons();
      if (!saveData.musicOn) {
        audio.stopMusic();
      } else {
        audio.unlock();
        if (state.mode !== 'paused') {
          audio.startMusic();
        }
      }
    }

    function returnToMenu() {
      stopCelebrationEffects();
      hideFingerHints('both');
      resetAllInputState();
      state.podiumScene = null;
      state.mode = 'menu';
      state.pedaling = false;
      ui.btnPedal.classList.remove('active');
      audio.startMusic('menu');
      ui.hud.classList.add('hidden');
      ui.pauseOverlay.classList.add('hidden');
      ui.resultOverlay.classList.add('hidden');
      ui.hofOverlay.classList.add('hidden');
      ui.shopOverlay.classList.add('hidden');
      const levelsOverlay = document.getElementById('levels-overlay');
      if (levelsOverlay) levelsOverlay.classList.add('hidden');
      const settingsOverlay = document.getElementById('settings-overlay');
      if (settingsOverlay) settingsOverlay.classList.add('hidden');
      ui.menuOverlay.classList.remove('hidden');
      renderMenuLevels();

      // Show cheerful house preview behind main menu
      applyWeatherTheme('sunny');
      snowParticles.visible = false;
      buildHouseWorld(false);
      houseGroup.visible = true;
      streetGroup.visible = false;
      camera.position.set(0, 12.8, 13.5);
      camera.lookAt(0, 0.5, 0.5);
    }

    ui.btnOpenHof.addEventListener('click', () => {
      audio.unlock();
      renderHallOfFame();
      ui.hofOverlay.classList.remove('hidden');
    });
    ui.btnCloseHof.addEventListener('click', () => ui.hofOverlay.classList.add('hidden'));

    ui.btnOpenShop.addEventListener('click', () => {
      audio.unlock();
      renderShop();
      ui.shopOverlay.classList.remove('hidden');
    });
    const btnDiffShop = document.getElementById('btn-diff-shop');
    const btnLevelsShop = document.getElementById('btn-levels-shop');
    [btnDiffShop, btnLevelsShop].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          audio.unlock();
          renderShop();
          ui.shopOverlay.classList.remove('hidden');
        });
      }
    });
    ui.btnCloseShop.addEventListener('click', () => {
      ui.shopOverlay.classList.add('hidden');
      renderMenuLevels();
      if (state.mode === 'result') {
        ui.resultOverlay.classList.remove('hidden');
        const nextLv = getNextSameModeLevel(state.levelIndex);
        const nextLocked = nextLv && isLevelLocked(nextLv);
        ui.btnResNext.classList.toggle('hidden', !(state.lastRunWon && !!nextLv && !nextLocked));
        if (!state.lastRunWon && ui.btnResShop) {
          const hasMtb = saveData.ownedBikes && saveData.ownedBikes.includes('mountain_pro');
          ui.btnResShop.classList.toggle('hidden', !!hasMtb);
          ui.resultMsg.textContent = hasMtb
            ? 'So close! Try again to beat the bell.'
            : 'So close! Try a faster bike from the Shop to beat the bell.';
        }
      }
    });

    ui.tabBikes.addEventListener('click', () => { currentShopTab = 'bikes'; renderShop(); });
    if (ui.tabHair) ui.tabHair.addEventListener('click', () => { currentShopTab = 'hair'; renderShop(); });
    ui.tabBags.addEventListener('click', () => { currentShopTab = 'bags'; renderShop(); });
    ui.tabHelmets.addEventListener('click', () => { currentShopTab = 'helmets'; renderShop(); });

    bindTapButton(ui.btnResShop, () => {
      currentShopTab = 'bikes';
      renderShop();
      ui.resultOverlay.classList.add('hidden');
      ui.shopOverlay.classList.remove('hidden');
    });

    bindTapButton(ui.btnMusicToggle, toggleMusicSetting);
    bindTapButton(ui.btnPauseMusic, toggleMusicSetting);
    bindTapButton(ui.btnPause, () => togglePause(true));
    bindTapButton(ui.btnResume, () => togglePause(false));
    bindTapButton(ui.btnRestart, () => startLevel(state.levelIndex));
    bindTapButton(ui.btnQuit, returnToMenu);

    bindTapButton(ui.btnResRetry, () => startLevel(state.levelIndex));
    bindTapButton(ui.btnResNext, () => {
      const nextLv = getNextSameModeLevel(state.levelIndex);
      if (nextLv) startLevel(state.levelIndex + 1);
      else returnToMenu();
    });
    const btnOpenLevels = document.getElementById('btn-open-levels');
    const charOverlay = document.getElementById('character-overlay');
    const charSelectGrid = document.getElementById('char-select-grid');
    const charStarsEl = document.getElementById('char-stars');
    const btnCharContinue = document.getElementById('btn-char-continue');
    const btnCloseChar = document.getElementById('btn-close-char');
    const levelsOverlay = document.getElementById('levels-overlay');
    const btnCloseLevels = document.getElementById('btn-close-levels');

    function renderCharacterSelect() {
      if (!charSelectGrid) return;
      if (charStarsEl) charStarsEl.textContent = saveData.stars;
      const curId = getSelectedCharacter().id;
      charSelectGrid.innerHTML = '';
      CHARACTER_CATALOG.forEach(ch => {
        const selected = ch.id === curId;
        const btn = document.createElement('button');
        btn.className = `char-tile${selected ? ' selected' : ''}`;
        btn.innerHTML = `
          <div class="char-portrait-wrap">
            <img src="${ch.portrait}" alt="${ch.name}" />
          </div>
          <div class="char-name">${ch.name}</div>
        `;
        btn.addEventListener('click', () => {
          audio.unlock();
          audio.pickup();
          saveData.selectedChar = ch.id;
          persistSave();
          renderCharacterSelect();
          if (charOverlay) charOverlay.classList.add('hidden');
          if (diffOverlay) {
            if (diffStarsEl) diffStarsEl.textContent = saveData.stars;
            diffOverlay.classList.remove('hidden');
          } else {
            renderMenuLevels();
            if (levelsOverlay) levelsOverlay.classList.remove('hidden');
          }
        });
        charSelectGrid.appendChild(btn);
      });
    }

    if (btnOpenLevels && charOverlay) {
      btnOpenLevels.addEventListener('click', () => {
        audio.unlock();
        renderCharacterSelect();
        charOverlay.classList.remove('hidden');
      });
    }
    const diffOverlay = document.getElementById('difficulty-overlay');
    const diffStarsEl = document.getElementById('diff-stars');
    const btnDiffSchool = document.getElementById('btn-diff-school');
    const btnDiffRace = document.getElementById('btn-diff-race');
    const btnCloseDiff = document.getElementById('btn-close-diff');

    function openDifficultyLevels(diff) {
      audio.unlock();
      selectedDifficulty = diff;
      if (diffOverlay) diffOverlay.classList.add('hidden');
      renderMenuLevels();
      if (levelsOverlay) levelsOverlay.classList.remove('hidden');
    }

    if (btnDiffSchool) btnDiffSchool.addEventListener('click', () => openDifficultyLevels('school'));
    if (btnDiffRace) btnDiffRace.addEventListener('click', () => openDifficultyLevels('race'));

    if (btnCharContinue && charOverlay && diffOverlay) {
      btnCharContinue.addEventListener('click', () => {
        audio.unlock();
        charOverlay.classList.add('hidden');
        if (diffStarsEl) diffStarsEl.textContent = saveData.stars;
        diffOverlay.classList.remove('hidden');
      });
    }
    if (btnCloseDiff && diffOverlay) {
      btnCloseDiff.addEventListener('click', () => {
        diffOverlay.classList.add('hidden');
        if (charOverlay) {
          renderCharacterSelect();
          charOverlay.classList.remove('hidden');
        }
      });
    }
    if (btnCloseChar && charOverlay) {
      btnCloseChar.addEventListener('click', () => charOverlay.classList.add('hidden'));
    }
    if (btnCloseLevels && levelsOverlay) {
      btnCloseLevels.addEventListener('click', () => {
        levelsOverlay.classList.add('hidden');
        if (diffOverlay) {
          if (diffStarsEl) diffStarsEl.textContent = saveData.stars;
          diffOverlay.classList.remove('hidden');
        }
      });
    }

    bindTapButton(ui.btnResMenu, () => {
      returnToMenu();
      if (levelsOverlay) levelsOverlay.classList.remove('hidden');
    });

    // Settings & Privacy modal (App Store compliance)
    const btnOpenSettings = document.getElementById('btn-open-settings');
    const settingsOverlay = document.getElementById('settings-overlay');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const btnResetSave = document.getElementById('btn-reset-save');
    if (btnOpenSettings && settingsOverlay) {
      btnOpenSettings.addEventListener('click', () => {
        audio.unlock();
        settingsOverlay.classList.remove('hidden');
      });
    }
    if (btnCloseSettings && settingsOverlay) {
      btnCloseSettings.addEventListener('click', () => settingsOverlay.classList.add('hidden'));
    }
    if (btnResetSave) {
      btnResetSave.addEventListener('click', () => {
        if (!window.confirm('Reset all stars, gear, and Hall of Fame records?')) return;
        saveData = {
          stars: 5,
          clearedLevels: [],
          bestTimes: {},
          bestChars: {},
          raceBestMedals: {},
          raceBestMedal: 0,
          ownedBikes: ['red_cruiser'],
          equippedBike: 'red_cruiser',
          ownedHair: ['short_brown'],
          equippedHair: 'short_brown',
          ownedBags: ['classic_red'],
          equippedBag: 'classic_red',
          ownedHelmets: ['classic_red'],
          equippedHelmet: 'classic_red',
          selectedChar: 'boy',
          musicOn: saveData.musicOn
        };
        persistSave();
        renderMenuLevels();
        if (settingsOverlay) settingsOverlay.classList.add('hidden');
        showToast('Progress reset!', 1800);
      });
    }

    // =========================================================================
    // 11. HOUSE PHASE UPDATE LOOP
    // =========================================================================
    function isCollidingHouse(nx, nz, r = 0.44) {
      if (nx < -6.0 + 0.15 + r || nx > 6.0 - 0.15 - r || nz < -6.0 + 0.15 + r) return true;
      if (nz > 6.0 - 0.15 - r && Math.abs(nx) > 1.28) return true;
      // Keep the front door 100% solid while shut so the player never glitches through before collecting all 3 items!
      const frontDoorOpen = Object.values(state.tasks).every(Boolean);
      if (!frontDoorOpen && nz > 5.38) return true;
      if (nz > 6.2) return true;
      for (let i = 0; i < state.houseColliders.length; i++) {
        const c = state.houseColliders[i];
        if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
          return true;
        }
      }
      return false;
    }

    let doorWarnCooldown = 0;

    function updateHouse(dt, t) {
      state.timeLeft -= dt;
      ui.hudTimer.textContent = formatTime(state.timeLeft);
      ui.hudTimer.classList.toggle('urgent', state.timeLeft <= 10);
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        finishLevel(false);
        return;
      }

      if (doorWarnCooldown > 0) doorWarnCooldown -= dt;

      let mx = 0;
      let mz = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
      if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
      if (keys['ArrowUp'] || keys['KeyW']) mz -= 1;
      if (keys['ArrowDown'] || keys['KeyS']) mz += 1;

      const isHouseLineClear = (x0, z0, x1, z1) => {
        const d = Math.hypot(x1 - x0, z1 - z0);
        const steps = Math.max(2, Math.ceil(d / 0.28));
        for (let s = 1; s < steps; s++) {
          const f = s / steps;
          if (isCollidingHouse(x0 + (x1 - x0) * f, z0 + (z1 - z0) * f, 0.42)) return false;
        }
        return true;
      };
      const findBestClearHouseNode = (px, pz) => {
        let bestClear = -1, bestClearD = Infinity;
        let bestAny = 0, bestAnyD = Infinity;
        for (let i = 0; i < HOUSE_NAV_NODES.length; i++) {
          const n = HOUSE_NAV_NODES[i];
          const d = Math.hypot(n.x - px, n.z - pz);
          if (d < bestAnyD) { bestAnyD = d; bestAny = n.id; }
          if (d < bestClearD && isHouseLineClear(px, pz, n.x, n.z)) { bestClearD = d; bestClear = n.id; }
        }
        return bestClear !== -1 ? bestClear : bestAny;
      };

      if (Math.hypot(mx, mz) > 0.08 || joy.active) {
        if (joy.active) { mx += joy.dx; mz += joy.dy; }
        houseTarget.active = false;
        if (houseTarget.mesh) houseTarget.mesh.visible = false;
      } else if (houseTarget.active) {
        const dRem = Math.hypot(houseTarget.x - state.playerX, houseTarget.z - state.playerZ);
        if (dRem <= 0.22) {
          houseTarget.active = false;
          if (houseTarget.mesh) houseTarget.mesh.visible = false;
        } else {
          let goalX = houseTarget.x;
          let goalZ = houseTarget.z;
          if (!isHouseLineClear(state.playerX, state.playerZ, houseTarget.x, houseTarget.z)) {
            const sId = findBestClearHouseNode(state.playerX, state.playerZ);
            const gId = findBestClearHouseNode(houseTarget.x, houseTarget.z);
            const nPath = (sId === gId) ? [sId] : [sId].concat(computeHousePath(sId, gId, 999, 999));
            // String-pull to the furthest visible waypoint on the path for smooth cornering!
            let pickedIdx = 0;
            for (let pi = nPath.length - 1; pi >= 0; pi--) {
              const nd = HOUSE_NAV_NODES[nPath[pi]];
              if (isHouseLineClear(state.playerX, state.playerZ, nd.x, nd.z)) {
                pickedIdx = pi;
                break;
              }
            }
            let nd = HOUSE_NAV_NODES[nPath[pickedIdx]];
            if (Math.hypot(nd.x - state.playerX, nd.z - state.playerZ) < 0.35) {
              if (pickedIdx + 1 < nPath.length) {
                nd = HOUSE_NAV_NODES[nPath[pickedIdx + 1]];
                goalX = nd.x; goalZ = nd.z;
              } else {
                goalX = houseTarget.x; goalZ = houseTarget.z;
              }
            } else {
              goalX = nd.x; goalZ = nd.z;
            }
          }
          const gdx = goalX - state.playerX;
          const gdz = goalZ - state.playerZ;
          const gLen = Math.hypot(gdx, gdz);
          if (gLen > 0.04) {
            mx = gdx / gLen;
            mz = gdz / gLen;
          }
        }
      }

      if (houseTarget.mesh && houseTarget.mesh.visible) {
        const pulse = 1.0 + Math.sin(t * 7.0) * 0.16;
        houseTarget.mesh.scale.setScalar(pulse);
      }

      const mag = Math.hypot(mx, mz);
      const speed = 5.4;
      const targetVx = mag > 0.08 ? (mx * (Math.min(1, mag) / mag) * speed) : 0;
      const targetVz = mag > 0.08 ? (mz * (Math.min(1, mag) / mag) * speed) : 0;
      const accel = mag > 0.08 ? Math.min(1, dt * 18) : Math.min(1, dt * 20);
      state.playerVelX = (state.playerVelX || 0) + (targetVx - (state.playerVelX || 0)) * accel;
      state.playerVelZ = (state.playerVelZ || 0) + (targetVz - (state.playerVelZ || 0)) * accel;
      const curSpd = Math.hypot(state.playerVelX, state.playerVelZ);
      const moving = curSpd > 0.25;
      if (curSpd > 0.02) {
        const dxStep = state.playerVelX * dt;
        const dzStep = state.playerVelZ * dt;
        const subSteps = Math.max(1, Math.min(4, Math.ceil(Math.hypot(dxStep, dzStep) / 0.10)));
        const sx = dxStep / subSteps;
        const sz = dzStep / subSteps;
        for (let st = 0; st < subSteps; st++) {
          if (!isCollidingHouse(state.playerX + sx, state.playerZ)) {
            state.playerX += sx;
          } else {
            // Gentle doorway corner-slide assist when walking perpendicular to a wall corner
            let nudged = false;
            if (Math.abs(sx) > Math.abs(sz) * 0.6) {
              for (const nDir of [-1, 1]) {
                if (!isCollidingHouse(state.playerX + sx, state.playerZ + nDir * 0.18)) {
                  state.playerZ += nDir * Math.min(0.06, Math.abs(sx) * 0.8);
                  nudged = true; break;
                }
              }
            }
            if (!nudged) state.playerVelX = 0;
          }
          if (!isCollidingHouse(state.playerX, state.playerZ + sz)) {
            state.playerZ += sz;
          } else {
            let nudged = false;
            if (Math.abs(sz) > Math.abs(sx) * 0.6) {
              for (const nDir of [-1, 1]) {
                if (!isCollidingHouse(state.playerX + nDir * 0.18, state.playerZ + sz)) {
                  state.playerX += nDir * Math.min(0.06, Math.abs(sz) * 0.8);
                  nudged = true; break;
                }
              }
            }
            if (!nudged) state.playerVelZ = 0;
          }
        }
        if (mag > 0.08) {
          const targetRot = Math.atan2(mx, mz);
          let diff = targetRot - state.playerRot;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          state.playerRot += diff * Math.min(1, dt * 11);
        }
      }

      if (state.player) {
        state.player.group.position.set(state.playerX, 0, state.playerZ);
        state.player.group.rotation.y = state.playerRot;
        const swing = moving ? Math.sin(t * 13) * 0.65 : 0;
        state.player.legL.rotation.x = swing;
        state.player.legR.rotation.x = -swing;
        state.player.armL.rotation.x = -swing * 0.85;
        state.player.armR.rotation.x = swing * 0.85;
        if (state.player.glbMixer && state.player.setGlbAnim) {
          if (moving) {
            state.player.glbIdleTimer = 0;
            state.player.setGlbAnim('walk', 0.16);
          } else {
            state.player.glbIdleTimer = (state.player.glbIdleTimer || 0) + dt;
            if (state.player.glbIdleTimer > 2.0 && state.player.glbActions.cheer) {
              state.player.setGlbAnim('cheer', 0.25);
            } else if (state.player.glbActions.look_around) {
              state.player.setGlbAnim('look_around', 0.22);
            }
          }
          state.player.glbMixer.update(dt * (state.player.glbCurAnim === 'walk' ? 1.45 : 1.0));
        } else if (state.player.glbModel) {
          // Gentle bounce preview when using a non-animated GLB (automatically replaced by real skeletal clip once animated boy.glb is exported!)
          if (state.player.glbBaseY === undefined) state.player.glbBaseY = state.player.glbModel.position.y;
          state.player.glbModel.position.y = state.player.glbBaseY + (moving ? Math.abs(Math.sin(t * 11)) * 0.08 : 0);
        }
      }

      // Cute bedroom puppy: follows player on Lv 1-2, or playfully steals backpack/shoe on Lv 3+!
      if (state.puppy && state.puppyState) {
        const ps = state.puppyState;
        state.puppy.tailPivot.rotation.z = Math.sin(t * (ps.stealing ? 22 : 14)) * (ps.stealing ? 0.65 : 0.45);
        if (ps.stealing) {
          ps.replanTimer = Math.max(0, (ps.replanTimer || 0) - dt);
          const curNodeId = findNearestHouseNode(ps.x, ps.z);
          const curNode = HOUSE_NAV_NODES[curNodeId];
          const playerNode = HOUSE_NAV_NODES[findNearestHouseNode(state.playerX, state.playerZ)];
          const distToPlayer = Math.hypot(state.playerX - ps.x, state.playerZ - ps.z);

          let needReplan = !Array.isArray(ps.path) || ps.path.length === 0;
          if (!needReplan && distToPlayer < 2.8 && ps.replanTimer <= 0) {
            const nextWp = HOUSE_NAV_NODES[ps.path[0]];
            if (nextWp && Math.hypot(nextWp.x - state.playerX, nextWp.z - state.playerZ) < distToPlayer) {
              needReplan = true;
            }
          }

          if (needReplan) {
            // Choose a fun escape target: loop around the living room table, or dash to a room far from the player!
            let bestGoal = 4;
            let bestScore = -1e9;
            for (let i = 0; i < HOUSE_NAV_NODES.length; i++) {
              const cand = HOUSE_NAV_NODES[i];
              if (cand.id === curNodeId || cand.room === 'hall') continue;
              const dFromPlayer = Math.hypot(cand.x - state.playerX, cand.z - state.playerZ);
              const dFromPup = Math.hypot(cand.x - ps.x, cand.z - ps.z);
              const diffRoomBonus = cand.room !== playerNode.room ? 2.6 : 0;
              const livingLoopBonus = (curNode.room === 'living' && cand.room === 'living' && dFromPlayer > 2.4) ? 1.4 : 0;
              const score = dFromPlayer * 1.35 + diffRoomBonus + livingLoopBonus + Math.min(dFromPup, 5.0) * 0.18 + Math.random() * 1.4;
              if (score > bestScore) {
                bestScore = score;
                bestGoal = cand.id;
              }
            }
            ps.path = computeHousePath(curNodeId, bestGoal, state.playerX, state.playerZ);
            ps.replanTimer = 0.55;
          }

          const targetNode = HOUSE_NAV_NODES[ps.path[0]] || HOUSE_NAV_NODES[0];
          const dx = targetNode.x - ps.x;
          const dz = targetNode.z - ps.z;
          const d = Math.hypot(dx, dz);
          if (d < 0.35) {
            ps.nodeId = targetNode.id;
            ps.path.shift();
          } else {
            const curCfg = LEVELS[state.levelIndex];
            let pupBaseSpd = 4.15;
            if (curCfg && curCfg.id >= 8 && curCfg.id <= 10) pupBaseSpd = 4.15 * 1.1 * 1.1;
            else if (curCfg && curCfg.id >= 6 && curCfg.id <= 7) pupBaseSpd = 4.15 * 1.1;
            const pSpd = Math.min(d, pupBaseSpd * dt);
            const nx = ps.x + (dx / d) * pSpd;
            const nz = ps.z + (dz / d) * pSpd;
            // Use tight wall-safe radius so puppy & carried prop never clip into walls/furniture
            const pupR = 0.34;
            if (!isCollidingHouse(nx, ps.z, pupR)) ps.x = nx;
            if (!isCollidingHouse(ps.x, nz, pupR)) ps.z = nz;
            const targetRot = Math.atan2(dx, dz);
            let rDiff = targetRot - ps.rot;
            while (rDiff > Math.PI) rDiff -= Math.PI * 2;
            while (rDiff < -Math.PI) rDiff += Math.PI * 2;
            ps.rot += rDiff * Math.min(1, dt * 12);
          }

          ps.y = Math.abs(Math.sin(t * 14)) * 0.13;
          state.puppy.legs.forEach((leg, i) => {
            leg.rotation.x = Math.sin(t * 18 + (i % 2 === 0 ? 0 : Math.PI)) * 0.62;
          });

          // Move the bag/shoe task beacon right along with the cheeky puppy!
          if (state.taskMeshes.bag && !state.tasks.bag) {
            state.taskMeshes.bag.x = ps.x;
            state.taskMeshes.bag.z = ps.z;
            state.taskMeshes.bag.group.position.set(ps.x, 0, ps.z);
          }
        } else if (ps.onBed) {
          if (moving && Math.hypot(state.playerX - ps.x, state.playerZ - ps.z) > 1.7) {
            ps.onBed = false;
            ps.hopping = true;
            ps.hopT = 0;
          }
        } else if (ps.hopping) {
          ps.hopT += dt * 2.4;
          const u = Math.min(1, ps.hopT);
          ps.x = -4.45 + 1.35 * u;
          ps.z = -4.2 + 1.65 * u;
          ps.y = 0.72 * (1 - u) + Math.sin(u * Math.PI) * 0.45;
          if (u >= 1) {
            ps.hopping = false;
            ps.y = 0;
          }
        } else {
          const dxPlayer = state.playerX - ps.x;
          const dzPlayer = state.playerZ - ps.z;
          const distToPlayer = Math.hypot(dxPlayer, dzPlayer);
          if (distToPlayer > 1.35) {
            // Check if a straight line to the player is clear of walls & furniture
            let lineClear = true;
            const steps = Math.max(2, Math.ceil(distToPlayer / 0.45));
            for (let s = 1; s < steps; s++) {
              const frac = s / steps;
              if (isCollidingHouse(ps.x + dxPlayer * frac, ps.z + dzPlayer * frac, 0.36)) {
                lineClear = false;
                break;
              }
            }
            let goalX = state.playerX;
            let goalZ = state.playerZ;
            if (!lineClear) {
              // Navigate smoothly through doorways & around furniture using the 16-node house graph!
              const curNodeId = findNearestHouseNode(ps.x, ps.z);
              const playerNodeId = findNearestHouseNode(state.playerX, state.playerZ);
              const fPath = computeHousePath(curNodeId, playerNodeId, 999, 999);
              let wpId = fPath[0];
              if (fPath.length > 1 && Math.hypot(HOUSE_NAV_NODES[wpId].x - ps.x, HOUSE_NAV_NODES[wpId].z - ps.z) < 0.65) {
                wpId = fPath[1];
              }
              goalX = HOUSE_NAV_NODES[wpId].x;
              goalZ = HOUSE_NAV_NODES[wpId].z;
            }
            const gdx = goalX - ps.x;
            const gdz = goalZ - ps.z;
            const gDist = Math.hypot(gdx, gdz);
            if (gDist > 0.08) {
              const pSpd = Math.min(4.4, Math.max(2.6, (distToPlayer - 0.8) * 2.5)) * dt;
              const step = Math.min(gDist, pSpd);
              const nx = ps.x + (gdx / gDist) * step;
              const nz = ps.z + (gdz / gDist) * step;
              if (!isCollidingHouse(nx, ps.z, 0.36)) ps.x = nx;
              if (!isCollidingHouse(ps.x, nz, 0.36)) ps.z = nz;
              const targetRot = Math.atan2(gdx, gdz);
              let rDiff = targetRot - ps.rot;
              while (rDiff > Math.PI) rDiff -= Math.PI * 2;
              while (rDiff < -Math.PI) rDiff += Math.PI * 2;
              ps.rot += rDiff * Math.min(1, dt * 12);
            }
            state.puppy.legs.forEach((leg, i) => {
              leg.rotation.x = Math.sin(t * 15 + (i % 2 === 0 ? 0 : Math.PI)) * 0.5;
            });
          } else {
            state.puppy.legs.forEach(leg => { leg.rotation.x *= 0.85; });
          }
        }
        state.puppy.group.position.set(ps.x, ps.y, ps.z);
        state.puppy.group.rotation.y = ps.rot;
        if (state.puppy.glbModel) {
          const pupMoving = ps.stealing || (!ps.onBed && !ps.hopping && Math.hypot(state.playerX - ps.x, state.playerZ - ps.z) > 1.35);
          const hopFreq = ps.stealing ? 16 : 12;
          const hopH = pupMoving ? Math.abs(Math.sin(t * hopFreq)) * 0.11 : Math.abs(Math.sin(t * 4.5)) * 0.015;
          state.puppy.glbModel.position.y = (state.puppy.glbBaseY || 0) + hopH;
          state.puppy.glbModel.rotation.z = pupMoving ? Math.sin(t * hopFreq) * 0.08 : 0;
          if (state.puppy.glbUniforms) {
            const targetMove = pupMoving ? 1.0 : 0.0;
            state.puppy._pupMoveBlend = (state.puppy._pupMoveBlend || 0) + (targetMove - (state.puppy._pupMoveBlend || 0)) * Math.min(1, dt * 10);
            state.puppy.glbUniforms.forEach(u => {
              u.uTime.value = t;
              u.uMove.value = state.puppy._pupMoveBlend;
              u.uWagSpeed.value = ps.stealing ? 22.0 : (pupMoving ? 17.0 : 12.0);
            });
          }
        }
      }

      // Animate & collect the 3 morning tasks
      const taskLabels = {
        teeth: '🪥 Teeth Sparkling Clean!',
        bag: state.puppyStolenKind === 'shoe' ? '👟 Caught the puppy & got your shoe!' : (state.puppyStolenKind === 'bag' ? '🎒 Caught the puppy & got your backpack!' : '🎒 School Bag Packed!'),
        breakfast: '🥣 Yummy Breakfast Eaten!'
      };
      Object.keys(state.taskMeshes).forEach((key, idx) => {
        const tm = state.taskMeshes[key];
        if (!tm || state.tasks[key]) return;
        tm.prop.rotation.y = t * 2.2 + idx;
        tm.prop.position.y = 0.78 + Math.sin(t * 3.5 + idx) * 0.12;
        tm.ring.scale.setScalar(1 + Math.sin(t * 4 + idx) * 0.08);

        const grabRadius = (key === 'bag' && state.puppyState && state.puppyState.stealing) ? 1.32 : 1.15;
        if (Math.hypot(state.playerX - tm.x, state.playerZ - tm.z) < grabRadius) {
          state.tasks[key] = true;
          tm.group.visible = false;
          if (key === 'bag' && state.puppyState && state.puppyState.stealing) {
            state.puppyState.stealing = false;
            state.puppyState.y = 0;
            if (state.puppyState.mouthProp) state.puppyState.mouthProp.visible = false;
          }
          audio.pickup();
          triggerHaptic('medium');
          spawnFxBurst(tm.x, 1.0, tm.z, [0xfef08a, 0x38bdf8, 0x4ade80, 0xf472b6], 18, 4.2, 4.8, 0.72, 1.1);
          if (key === 'bag' && state.player) {
            state.player.backpack.visible = true;
            if (state.player.glbBackpack) state.player.glbBackpack.visible = true;
          }
          updateTaskChipsUI();

          const allDone = Object.values(state.tasks).every(Boolean);
          showToast(allDone ? '🚪 All Ready! Head out the front door!' : taskLabels[key], 1900);
        }
      });

      const allDone = Object.values(state.tasks).every(Boolean);
      if (state.frontDoorPivot) {
        // Swing the front door smoothly wide open outward once all 3 items are collected!
        const targetDoorRot = allDone ? (Math.PI * 0.62) : 0;
        if (allDone && !state.frontDoorOpenedSound) {
          state.frontDoorOpenedSound = true;
          audio.doorOpen();
        }
        state.frontDoorPivot.rotation.y += (targetDoorRot - state.frontDoorPivot.rotation.y) * Math.min(1, dt * 6.5);
      }
      if (state.exitRing) {
        state.exitRing.material.opacity = allDone ? (0.65 + Math.sin(t * 7) * 0.25) : 0.22;
        state.exitRing.scale.setScalar(allDone ? (1.02 + Math.sin(t * 6) * 0.1) : 1.0);
      }

      // Front doorway exit check
      if (Math.abs(state.playerX) < 1.35 && state.playerZ > 5.1) {
        if (allDone) {
          triggerHaptic('success');
          enterStreetPhase();
          return;
        } else if (doorWarnCooldown <= 0) {
          doorWarnCooldown = 1.6;
          const left = Object.keys(state.tasks).filter(k => !state.tasks[k]);
          showToast(`Finish ${left[0]} before leaving!`, 1400);
        }
      }

      // Smooth camera tracking over house
      const camTx = state.playerX * 0.42;
      const camTz = state.playerZ * 0.42 + 12.2;
      camera.position.x += (camTx - camera.position.x) * Math.min(1, dt * 5);
      camera.position.y += (12.4 - camera.position.y) * Math.min(1, dt * 5);
      camera.position.z += (camTz - camera.position.z) * Math.min(1, dt * 5);
      camera.lookAt(state.playerX * 0.3, 0.5, state.playerZ * 0.35 + 0.4);

      if (snowParticles.visible) {
        updateSnowParticles(dt, state.playerX, 0, state.playerZ);
      }
    }

    // =========================================================================
    // 12. STREET & MOUNTAIN TRACK UPDATE LOOP
    // =========================================================================
    function updateSnowParticles(dt, cx, cy, cz) {
      const pos = snowGeo.attributes.position.array;
      for (let i = 0; i < snowCount; i++) {
        pos[i * 3] -= 1.4 * dt;
        pos[i * 3 + 1] -= 4.8 * dt;
        if (pos[i * 3 + 1] < -2) {
          pos[i * 3] = (Math.random() - 0.5) * 44;
          pos[i * 3 + 1] = 22;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 54;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;
      snowParticles.position.set(cx, cy, cz);
    }

    let fxTrailTimer = 0;
    let camShakeTimer = 0;
    let camShakeMag = 0;
    const speedLinesEl = document.getElementById('speed-lines');
    const splashOverlayEl = document.getElementById('splash-overlay');
    let splashOverlayTimer = null;
    function triggerSplashScreen() {
      if (!splashOverlayEl) return;
      splashOverlayEl.classList.remove('active');
      void splashOverlayEl.offsetWidth;
      splashOverlayEl.classList.add('active');
      if (splashOverlayTimer) clearTimeout(splashOverlayTimer);
      splashOverlayTimer = setTimeout(() => {
        splashOverlayEl.classList.remove('active');
      }, 2750);
    }
    const hudSpeedEl = document.getElementById('hud-speed');

    function triggerCrash(msg) {
      const cfg = LEVELS[state.levelIndex];
      if (state.invulnTimer > 0) return;
      state.stunTimer = cfg.stunDuration || 0.85;
      state.invulnTimer = state.stunTimer + 0.85;
      state.bikeSpeed = state.isMountain ? 4.0 : 2.2;
      camShakeTimer = 0.32;
      camShakeMag = 0.34;
      spawnFxBurst(state.bikeX, state.bikeY + 1.0, state.bikeZ, [0xfef08a, 0xf97316, 0xf43f5e, 0xffffff], 18, 6.2, 5.2, 0.65, 1.2);
      if (!state.isMountain && cfg.crashPenalty) {
        state.timeLeft = Math.max(0, state.timeLeft - cfg.crashPenalty);
      }
      audio.crash();
      triggerHaptic('heavy');
      showToast(msg, 1500);
    }

    function updateStreet(dt, t) {
      const cfg = LEVELS[state.levelIndex];
      const bikeSpec = getEquippedBike();

      if (state.isMountain) {
        state.elapsedTime += dt;
        ui.hudTimer.textContent = formatStopwatch(state.elapsedTime);
      } else {
        state.timeLeft -= dt;
        ui.hudTimer.textContent = formatTime(state.timeLeft);
        ui.hudTimer.classList.toggle('urgent', state.timeLeft <= 10);
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          finishLevel(false);
          return;
        }
      }

      if (state.stunTimer > 0) state.stunTimer = Math.max(0, state.stunTimer - dt);
      if (state.invulnTimer > 0) state.invulnTimer = Math.max(0, state.invulnTimer - dt);
      if (state.slowTimer > 0) state.slowTimer = Math.max(0, state.slowTimer - dt);
      if (state.pedalBoostTimer > 0) state.pedalBoostTimer = Math.max(0, state.pedalBoostTimer - dt);
      if (state.landingGraceTimer > 0) state.landingGraceTimer = Math.max(0, state.landingGraceTimer - dt);
      if (state.roofBounceWindow > 0) state.roofBounceWindow = Math.max(0, state.roofBounceWindow - dt);
      if (state.roofBounceCooldown > 0) state.roofBounceCooldown = Math.max(0, state.roofBounceCooldown - dt);

      const slope = getRoadSlope(state.bikeZ);
      const isPedaling = state.pedaling || state.pedalBoostTimer > 0;
      const baseCruise = state.isMountain ? 15.5 : 8.4;
      const pedalMax = state.isMountain ? 26.5 : 14.6;
      const speedMult = state.isMountain ? 1.22 : bikeSpec.speedMult;

      let targetSpeed = (isPedaling ? pedalMax : baseCruise) * speedMult;
      // Uphill slows slightly, downhill speeds up!
      targetSpeed -= Math.sin(slope) * (state.isMountain ? 14.0 : 7.5);
      if (state.slowTimer > 0) targetSpeed *= 0.56;
      if (state.stunTimer > 0) targetSpeed = 1.6;

      state.bikeSpeed += (targetSpeed - state.bikeSpeed) * Math.min(1, dt * (isPedaling ? 5.2 : 3.2));
      state.bikeSpeed = Math.max(1.2, state.bikeSpeed);

      state.bikeZ -= state.bikeSpeed * dt;

      // Smooth lane steering (supports 4-lane street/time-trial & 6-lane Mountain Race)
      const activeLanes = getActiveLanes();
      const targetX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, state.bikeLane))];
      const steerDelta = targetX - state.bikeX;
      state.bikeX += steerDelta * Math.min(1, dt * 10.5);

      // Ground height (pavement is +0.14 on outer lanes 0 & 3 in regular/snow street levels; arched bridge deck on Jungle Race)
      const isPavement = !state.isMountain && (state.bikeLane === 0 || state.bikeLane === 3);
      const bridgeInfo = getJungleBridgeInfo(state.bikeX, state.bikeZ);
      const groundY = getRoadHeight(state.bikeZ) + (isPavement ? 0.14 : 0.0) + bridgeInfo.height;
      const effectiveSlope = bridgeInfo.onBridge ? bridgeInfo.slope : slope;

      // Hug normal downhill slopes smoothly without micro-bouncing; only enter free-fall on real jumps or sheer cliff drops!
      const isIntentionalAir = state.bikeVelY > 0 || state.fromRampJump || (state.bikeY - groundY >= 0.65);
      if (isIntentionalAir) {
        state.bikeVelY -= 24.0 * dt;
        state.bikeY += state.bikeVelY * dt;
        if (state.bikeY <= groundY) {
          state.bikeY = groundY;
          state.bikeVelY = 0;
          if (state.fromRampJump) {
            state.fromRampJump = false;
            state.landingGraceTimer = 0.45;
            state.roofBounceWindow = 0;
            spawnFxBurst(state.bikeX, groundY + 0.35, state.bikeZ, [0xfef08a, 0xfacc15, 0xffffff], 14, 4.4, 3.6, 0.48, 1.0);
          }
        }
      } else {
        state.bikeY = groundY;
        state.bikeVelY = 0;
      }

      const airborneHeight = Math.max(0, state.bikeY - groundY);

      // Brief golden sparkle aura around bike during post-ramp landing grace window
      if (state.landingGraceTimer > 0 && Math.random() < dt * 22) {
        spawnFxBurst(
          state.bikeX + (Math.random() - 0.5) * 0.8,
          state.bikeY + 0.55 + Math.random() * 0.5,
          state.bikeZ + (Math.random() - 0.5) * 0.8,
          [0xfef08a, 0xfacc15, 0xffffff],
          2, 1.6, 1.8, 0.32, 0.78
        );
      }

      // Projected circular landing shadow directly on the road beneath the bike
      if (state.bikeShadow) {
        const overGap = state.isCanyon && ((state.bikeZ < -419 && state.bikeZ > -490) || (state.bikeZ < -880 && state.bikeZ > -906));
        state.bikeShadow.group.visible = !overGap;
        state.bikeShadow.group.position.set(state.bikeX, groundY + 0.06, state.bikeZ);
        state.bikeShadow.group.rotation.x = slope;
        const shScale = Math.max(0.55, 1.05 - airborneHeight * 0.085);
        state.bikeShadow.disc.scale.setScalar(shScale);
        state.bikeShadow.disc.material.opacity = Math.max(0.24, 0.44 - airborneHeight * 0.035);
        const showRing = airborneHeight > 0.25;
        state.bikeShadow.ring.visible = showRing;
        if (showRing) {
          state.bikeShadow.ring.scale.setScalar(shScale * (1.0 + Math.sin(t * 10) * 0.08));
        }
      }

      // Update bike & rider 3D transform + smooth damped lean, yaw, pitch & continuous pedaling!
      if (state.bikeRig) {
        state.bikeRig.group.position.set(state.bikeX, state.bikeY, state.bikeZ);
        const targetBikeRoll = Math.max(-0.34, Math.min(0.34, -steerDelta * 0.15));
        state.bikeRig.group.rotation.z += (targetBikeRoll - state.bikeRig.group.rotation.z) * Math.min(1, dt * 10);
        const targetBikeYaw = Math.max(-0.32, Math.min(0.32, -steerDelta * 0.14));
        state.bikeRig.group.rotation.y += (targetBikeYaw - state.bikeRig.group.rotation.y) * Math.min(1, dt * 10);
        const targetBikePitch = airborneHeight > 0.15
          ? Math.max(-0.42, Math.min(0.45, state.bikeVelY * 0.04))
          : effectiveSlope;
        state.bikeRig.group.rotation.x += (targetBikePitch - state.bikeRig.group.rotation.x) * Math.min(1, dt * 9);

        // Blink gently during brief invulnerability after crash
        state.bikeRig.group.visible = state.invulnTimer <= 0 || Math.floor(t * 16) % 2 === 0;

        // Clamp per-frame angular step below Nyquist so wheel tread lugs visibly roll forward at every speed!
        const wheelSpin = Math.min(0.24, state.bikeSpeed * dt * 1.15);
        state.bikeRig.bike.frontWheel.rotation.x -= wheelSpin;
        state.bikeRig.bike.backWheel.rotation.x -= wheelSpin;

        // Accumulate pedal phase continuously so pressing/releasing PEDAL never snaps leg positions!
        const pedalSpeed = isPedaling ? (11.5 + Math.min(4.5, state.bikeSpeed * 0.16)) : 5.2;
        if (airborneHeight <= 0.18) {
          state.pedalPhase = (state.pedalPhase || 0) + dt * pedalSpeed;
        }
        const ph = state.pedalPhase || 0;

        // Articulated cycling motion locked cleanly onto the rotating pedals!
        const rdr = state.bikeRig.rider;
        const baseRiderY = state.isMountain ? 0.30 : 0.28;
        if (airborneHeight > 0.18) {
          rdr.group.position.y += (baseRiderY + 0.055 - rdr.group.position.y) * Math.min(1, dt * 8);
          rdr.group.rotation.z += (0 - rdr.group.rotation.z) * Math.min(1, dt * 8);
        } else {
          // Subtle natural pedaling shoulder rock + slight standing-on-pedals lift when sprinting/climbing!
          const sprintEffort = isPedaling ? 1.0 : 0.32;
          const climbBoost = effectiveSlope > 0.03 ? 0.035 : 0;
          const targetRiderY = baseRiderY + climbBoost + Math.abs(Math.sin(ph)) * 0.018 * sprintEffort;
          rdr.group.position.y += (targetRiderY - rdr.group.position.y) * Math.min(1, dt * 12);
          const targetRiderSway = Math.sin(ph) * 0.045 * sprintEffort - targetBikeRoll * 0.35;
          rdr.group.rotation.z += (targetRiderSway - rdr.group.rotation.z) * Math.min(1, dt * 10);
        }
        animateBikePedalingIK(rdr, state.bikeRig.bike, ph, airborneHeight, dt);
        // Rider subtly looks into the turn when swerving lanes!
        if (rdr.headGrp) {
          const targetHeadYaw = Math.max(-0.24, Math.min(0.24, -steerDelta * 0.12));
          rdr.headGrp.rotation.y += (targetHeadYaw - rdr.headGrp.rotation.y) * Math.min(1, dt * 9);
        }

        // Animate the cute puppy peeking out of the backpack (and full body floating UP with wagging paws for 2.5s on the big canyon drop!)
        if (state.bikeRig.backpackPup) {
          const bp = state.bikeRig.backpackPup;
          if (state.pupFloatT > 0) {
            state.pupFloatT += dt;
            const bx = bp.basePos ? bp.basePos.x : 0;
            const by = bp.basePos ? bp.basePos.y : 1.24;
            const bz = bp.basePos ? bp.basePos.z : -0.25;
            if (state.pupFloatT >= 0.25 && state.pupFloatT <= 2.75) {
              const u = (state.pupFloatT - 0.25) / 2.5; // Full 2.5-second zero-G float!
              const arc = Math.sin(u * Math.PI);
              if (bp.glbHolder) {
                if (bp.glbInBagUniform) bp.glbInBagUniform.value = 0.0;
                if (bp.glbTimeUniform) bp.glbTimeUniform.value = t;
                if (bp.glbFloatUniform) bp.glbFloatUniform.value = 1.0;
                if (bp.glbRimPaws) bp.glbRimPaws.visible = false;
                if (bp.glbTongue) bp.glbTongue.rotation.x = 0.28 + Math.sin(t * 22) * 0.2;
                bp.group.position.set(bx, by + arc * 1.15, bz - arc * 0.22);
                bp.glbHolder.position.y = 0;
                bp.glbHolder.rotation.z = Math.sin(u * Math.PI * 5.0) * 0.28;
                bp.glbHolder.rotation.x = Math.sin(u * Math.PI * 3.0) * 0.16;
              } else {
                bp.fullBody.visible = true;
                bp.staticPaws.visible = false;
                bp.group.position.set(bx, by + arc * 1.15, bz - arc * 0.22);
                bp.head.position.y = 0;
                bp.head.rotation.z = Math.sin(u * Math.PI * 5.0) * 0.28;
                bp.tongue.rotation.x = 0.28 + Math.sin(t * 22) * 0.2;
                bp.ears[0].rotation.z = -2.75 - arc * 0.75;
                bp.ears[1].rotation.z =  2.75 + arc * 0.75;
                bp.tailPivot.rotation.z = Math.sin(t * 28) * 0.75;
                bp.legs.forEach((leg, li) => {
                  leg.rotation.x = Math.sin(t * 24 + li * 1.55) * 0.88;
                  leg.rotation.z = Math.cos(t * 18 + li) * 0.22;
                });
              }
            } else if (state.pupFloatT > 2.75) {
              state.pupFloatT = 0;
              if (bp.glbHolder) {
                if (bp.glbInBagUniform) bp.glbInBagUniform.value = 1.0;
                if (bp.glbFloatUniform) bp.glbFloatUniform.value = 0.0;
                if (bp.glbRimPaws) bp.glbRimPaws.visible = true;
                bp.glbHolder.rotation.set(0, 0, 0);
              } else {
                bp.fullBody.visible = false;
                bp.staticPaws.visible = true;
              }
              bp.group.position.set(bx, by, bz);
            }
          } else {
            const bx = bp.basePos ? bp.basePos.x : 0;
            const by = bp.basePos ? bp.basePos.y : 1.24;
            const bz = bp.basePos ? bp.basePos.z : -0.25;
            bp.group.position.set(bx, by, bz);
            if (bp.glbHolder) {
              if (bp.glbInBagUniform) bp.glbInBagUniform.value = 1.0;
              if (bp.glbFloatUniform) bp.glbFloatUniform.value = 0.0;
              if (bp.glbRimPaws) bp.glbRimPaws.visible = true;
              if (bp.glbTongue) {
                bp.glbTongue.rotation.x = 0.24 + Math.sin(t * 14) * 0.16;
                bp.glbTongue.rotation.z = Math.sin(t * 9) * 0.12;
              }
              bp.glbHolder.position.y = Math.sin(t * 9.5) * 0.016;
              bp.glbHolder.rotation.z = Math.sin(t * 4.5) * 0.09;
              bp.glbHolder.rotation.x = 0;
            } else {
              bp.fullBody.visible = false;
              bp.staticPaws.visible = true;
              bp.head.position.y = Math.sin(t * 9.5) * 0.018;
              bp.head.rotation.z = Math.sin(t * 4.5) * 0.12;
              bp.tongue.rotation.x = 0.22 + Math.sin(t * 14) * 0.14;
              bp.ears[0].rotation.z = -2.75 + Math.sin(t * 11) * 0.16;
              bp.ears[1].rotation.z = 2.75 - Math.sin(t * 11) * 0.16;
            }
          }
        }
      }

      // ---- RAMPS / DIRT JUMPS ----
      for (let i = 0; i < state.ramps.length; i++) {
        const r = state.ramps[i];
        // Highlight street ramp arrows brighter green/gold when landing zone is wide open
        if (r.mat && !r.isDirt) {
          let laneClear = true;
          for (let j = 0; j < state.cars.length; j++) {
            const c = state.cars[j];
            if (c.laneIdx === r.laneIdx && c.z >= r.z - 26 && c.z <= r.z - 16) {
              laneClear = false;
              break;
            }
          }
          if (laneClear) {
            r.mat.emissive.setHex(0x4ade80);
            r.mat.emissiveIntensity = 0.28 + Math.sin(t * 6 + i) * 0.12;
          } else {
            r.mat.emissive.setHex(0x000000);
            r.mat.emissiveIntensity = 0;
          }
        }
        if (!r.used && Math.abs(state.bikeX - r.x) < (r.halfW || 1.55) && Math.abs(state.bikeZ - r.z) < 2.6) {
          r.used = true;
          if (r.isMegaCliff) {
            state.cliffLaunched = true;
            state.pupFloatT = 0.001;
            state.bikeVelY = 18.5;
            state.bikeSpeed = Math.max(state.bikeSpeed + 5.5, 30.0);
            state.fromRampJump = true;
            state.landingGraceTimer = 0;
            camShakeTimer = 0.28;
            camShakeMag = 0.22;
            spawnFxBurst(state.bikeX, state.bikeY + 0.6, state.bikeZ, [0xfef08a, 0xf97316, 0xffffff], 24, 7.2, 6.0, 0.75, 1.35);
            audio.ramp();
            triggerHaptic('heavy');
            showToast('🦅 MEGA CANYON JUMP! Soaring through the clouds!', 2400);
          } else if (r.isRiverJump || r.isLagoonJump) {
            state.riverLaunched = true;
            state.bikeVelY = r.isLagoonJump ? 10.6 : 15.2;
            state.bikeSpeed = Math.max(state.bikeSpeed + 4.8, 30.0);
            state.fromRampJump = true;
            state.landingGraceTimer = 0;
            camShakeTimer = 0.24;
            camShakeMag = 0.18;
            spawnFxBurst(state.bikeX, state.bikeY + 0.5, state.bikeZ, r.isLagoonJump ? [0x2dd4bf, 0x4ade80, 0xfef08a, 0xffffff] : [0x38bdf8, 0xbae6fd, 0xfef08a, 0xffffff], 20, 6.5, 5.2, 0.68, 1.25);
            audio.ramp();
            triggerHaptic('medium');
            showToast(r.isLagoonJump ? '🐊 BRIDGE AIR! Flying over the crocs!' : '🌊 RIVER CANYON JUMP! Soaring over the rapids!', 2000);
          } else {
            state.bikeVelY = r.isDirt ? 13.4 : 12.8;
            state.bikeSpeed += r.isDirt ? 5.2 : 3.4;
            state.fromRampJump = true;
            state.landingGraceTimer = 0;
            camShakeTimer = 0.22;
            camShakeMag = 0.16;
            spawnFxBurst(state.bikeX, state.bikeY + 0.4, state.bikeZ, r.isDirt ? [0xfef08a, 0xd97706, 0xf97316] : [0xfef08a, 0x38bdf8, 0x4ade80], 16, 5.6, 4.6, 0.6, 1.15);
            audio.ramp();
            triggerHaptic('medium');
            showToast(r.isDirt ? '🦅 BIG AIR!' : '🚀 RAMP BOOST!', 1100);
          }
        }
      }

      // Grand Canyon cliff launch safety net + river miss SPLASH respawn + soaring birds + flowing river!
      if (state.isCanyon) {
        if (!state.cliffLaunched && state.bikeZ <= -416) {
          state.cliffLaunched = true;
          state.pupFloatT = 0.001;
          state.bikeVelY = 18.5;
          state.bikeSpeed = Math.max(state.bikeSpeed + 5.5, 30.0);
          state.fromRampJump = true;
          audio.ramp();
          showToast('🦅 MEGA CANYON JUMP! Soaring through the clouds!', 2400);
        }
        // If player misses the single river jump and lands in the river (-881 -> -905), SPLASH for an extra second & respawn slowed down on far side!
        if (!state.riverLaunched && state.bikeZ <= -881 && state.bikeZ >= -905 && airborneHeight < 0.85) {
          state.riverLaunched = true;
          state.bikeZ = -909;
          state.bikeY = getRoadHeight(-909);
          state.bikeVelY = 0;
          state.fromRampJump = false;
          state.bikeSpeed = 2.0;
          state.stunTimer = 2.05;
          state.slowTimer = 2.25;
          state.invulnTimer = 2.85;
          camShakeTimer = 0.35;
          camShakeMag = 0.32;
          spawnFxBurst(state.bikeX, state.bikeY + 0.8, -893, [0x38bdf8, 0x0284c7, 0xbae6fd, 0xffffff], 28, 7.2, 6.4, 0.8, 1.35);
          audio.splash();
          triggerHaptic('heavy');
          triggerSplashScreen();
        }
        if (state.crossRiverMat && state.crossRiverMat.map) {
          state.crossRiverMat.map.offset.x -= dt * 0.9;
        }
        // Animate white-water chevrons smoothly following the curved river spline!
        if (state.riverCurve) {
          for (let i = 0; i < state.riverRipples.length; i++) {
            const rp = state.riverRipples[i];
            rp.u = (rp.u + rp.speed * dt) % 1;
            const pt = state.riverCurve.getPointAt(rp.u);
            const tan = state.riverCurve.getTangentAt(rp.u).normalize();
            const nx = -tan.z;
            const nz = tan.x;
            rp.group.position.set(pt.x + nx * rp.lateral, pt.y + 0.14, pt.z + nz * rp.lateral);
            rp.group.rotation.y = Math.atan2(-tan.z, tan.x);
          }
        }
        if (state.fishermanBobber) {
          state.fishermanBobber.group.position.y = state.fishermanBobber.baseY + Math.sin(t * 4.2) * 0.09;
        }

        // Animate soaring birds gliding underneath the cliff jump chasm
        for (let i = 0; i < state.canyonBirds.length; i++) {
          const b = state.canyonBirds[i];
          b.x += b.dir * b.speed * dt;
          if (b.x > 19) { b.x = 19; b.dir = -1; }
          if (b.x < -19) { b.x = -19; b.dir = 1; }
          const flap = Math.sin(t * 7.5 + b.phase) * 0.55;
          b.wingL.rotation.z = flap;
          b.wingR.rotation.z = -flap;
          b.group.position.set(b.x, b.y + Math.sin(t * 2.2 + b.phase) * 0.9, b.z);
          b.group.rotation.y = b.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        }
      }

      // ---- JUNGLE RACE ANIMATIONS: PARROTS, TEMPLE BOULDERS, MONKEYS, SNAPPING CROCS & WATERFALL ----
      if (state.isJungle) {
        // Animate colorful tropical parrots/toucans
        for (let i = 0; i < state.canyonBirds.length; i++) {
          const b = state.canyonBirds[i];
          b.x += b.dir * b.speed * dt;
          if (b.x > 19) { b.x = 19; b.dir = -1; }
          if (b.x < -19) { b.x = -19; b.dir = 1; }
          const flap = Math.sin(t * 9.0 + b.phase) * 0.58;
          b.wingL.rotation.z = flap;
          b.wingR.rotation.z = -flap;
          b.group.position.set(b.x, b.y + Math.sin(t * 2.6 + b.phase) * 0.8, b.z);
          b.group.rotation.y = b.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        }

        // Rolling stone temple boulders: enter from the right (+17) and roll continuously off the left (-17) in a loop!
        for (let i = 0; i < state.jungleBoulders.length; i++) {
          const b = state.jungleBoulders[i];
          b.x -= b.speed * dt;
          if (b.x < -17.5) b.x = 17.5;
          b.mesh.position.set(b.x, getRoadHeight(b.z) + 1.15, b.z);
          b.mesh.rotation.z += b.speed * dt * 0.9;
          if (airborneHeight < 2.0 && Math.abs(state.bikeX - b.x) < 1.35 && Math.abs(state.bikeZ - b.z) < 1.35) {
            triggerCrash('🪨 Watch out for the rolling temple boulder!');
          }
        }

        // Helper: check if a world (x, z) overlaps any jump ramp (handles both single-lane & wide multi-lane jumps!)
        function isPointNearRamp(xPos, zPos, padX = 1.15, padZ = 2.6) {
          for (let j = 0; j < state.ramps.length; j++) {
            const r = state.ramps[j];
            if (Math.abs(xPos - r.x) < (r.halfW || 1.6) + padX && Math.abs(zPos - r.z) < (r.halfL || 3.0) + padZ) {
              return true;
            }
          }
          return false;
        }

        // Helper: check if a jungle lane ahead is blocked by a palm tree, ramp, or giant snake so animals walk AROUND them!
        function isJungleLaneBlocked(laneIdx, zPos) {
          const lx = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, laneIdx))];
          for (let j = 0; j < state.trailTrees.length; j++) {
            if (state.trailTrees[j].laneIdx === laneIdx && Math.abs(state.trailTrees[j].z - zPos) < 4.5) return true;
          }
          if (isPointNearRamp(lx, zPos, 1.25, 3.2)) return true;
          for (let j = 0; j < state.jungleSnakes.length; j++) {
            if (state.jungleSnakes[j].lanes.includes(laneIdx) && Math.abs(state.jungleSnakes[j].z - zPos) < 3.5) return true;
          }
          return false;
        }

        // 4 JUNGLE MONKEYS TOGETHER: clustered in a stationary dancing troupe!
        for (let i = 0; i < state.jungleMonkeys.length; i++) {
          const m = state.jungleMonkeys[i];
          const baseMY = getRoadHeight(m.z);
          if (m.glbMixer) {
            m.glbMixer.update(dt);
            m.group.position.set(m.x, baseMY, m.z);
            m.group.rotation.y = 0;
            m.group.rotation.x = 0;
          } else {
            const groove = Math.abs(Math.sin(t * 7.5 + m.phase)) * 0.16;
            m.group.position.set(m.x, baseMY + groove, m.z);
            m.group.rotation.y = Math.sin(t * 3.5 + m.phase) * 0.25;
            if (m.arms && m.legs) {
              m.arms[0].rotation.x = -0.85 - Math.sin(t * 8 + m.phase) * 0.55;
              m.arms[1].rotation.x = -0.85 + Math.sin(t * 8 + m.phase) * 0.55;
              m.legs[0].rotation.x = Math.sin(t * 7.5 + m.phase) * 0.25;
              m.legs[1].rotation.x = -Math.sin(t * 7.5 + m.phase) * 0.25;
            }
          }

          if (airborneHeight < 1.5 && Math.abs(state.bikeX - m.x) < 0.92 && Math.abs(state.bikeZ - m.z) < 0.92) {
            triggerCrash('🐒 Cheeky dancing monkeys! Watch out!');
          }
        }

        // Prowling Black Panthers running uphill (+Z) towards the player, weaving cleanly AROUND trees & jump ramps!
        for (let i = 0; i < state.junglePanthers.length; i++) {
          const p = state.junglePanthers[i];
          if (isJungleLaneBlocked(p.laneIdx, p.z + 8.0) || isJungleLaneBlocked(p.laneIdx, p.z + 4.0) || isPointNearRamp(p.x, p.z + 2.5, 1.0, 2.2)) {
            const cands = [p.laneIdx - 1, p.laneIdx + 1, p.laneIdx - 2, p.laneIdx + 2]
              .filter(l => l >= 0 && l < activeLanes.length);
            for (let c = 0; c < cands.length; c++) {
              if (!isJungleLaneBlocked(cands[c], p.z) && !isJungleLaneBlocked(cands[c], p.z + 4.0) && !isJungleLaneBlocked(cands[c], p.z + 8.5)) {
                p.laneIdx = cands[c];
                break;
              }
            }
          }
          const targetPX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, p.laneIdx))];
          const pDx = targetPX - p.x;
          p.x += pDx * Math.min(1, dt * 6.0);
          if (!isPointNearRamp(p.x, p.z + p.speed * dt, 0.85, 1.8)) {
            p.z += p.speed * dt;
          }
          if (p.z > -855 && p.z < -818) p.z = -818;
          if (p.z > -18) {
            p.z = -state.routeLength + 70;
            p.laneIdx = Math.floor(Math.random() * activeLanes.length);
          }
          p.group.position.set(p.x, getRoadHeight(p.z) + Math.abs(Math.sin(t * 10 + p.phase)) * 0.12, p.z);
          p.group.rotation.y = Math.max(-0.55, Math.min(0.55, pDx * 0.28));
          p.group.rotation.x = getRoadSlope(p.z);
          p.tail.rotation.z = Math.sin(t * 9 + p.phase) * 0.35;
          p.legs.forEach((leg, li) => {
            leg.rotation.x = Math.sin(t * 11 + p.phase + (li % 2 === 0 ? 0 : Math.PI)) * 0.55;
          });
          if (airborneHeight < 1.6 && Math.abs(state.bikeX - p.x) < 1.25 && Math.abs(state.bikeZ - p.z) < 1.05) {
            triggerCrash('🐆 Whoa! Watch out for the black panther!');
          }
        }

        // Giant 2-Lane Jungle Python slithering continuously across the track (right to left in a loop!)
        for (let i = 0; i < state.jungleSnakes.length; i++) {
          const sn = state.jungleSnakes[i];
          sn.x -= (sn.speed || 3.4) * dt;
          if (sn.x < -14.5) sn.x = 14.5;
          sn.group.position.x = sn.x;
          // Keep active lane coverage updated for AI & animal avoidance
          const coveredLanes = [];
          for (let li = 0; li < activeLanes.length; li++) {
            if (Math.abs(activeLanes[li] - sn.x) < sn.halfW + 0.5) coveredLanes.push(li);
          }
          sn.lanes = coveredLanes;
          for (let k = 0; k < sn.segs.length; k++) {
            const sg = sn.segs[k];
            sg.mesh.position.z = Math.sin(t * 6.5 + sn.phase + k * 0.7) * 0.45;
          }
          sn.tongue.scale.x = 0.6 + Math.abs(Math.sin(t * 10 + sn.phase)) * 0.8;
          if (airborneHeight < 1.15 && Math.abs(state.bikeX - sn.x) < sn.halfW && Math.abs(state.bikeZ - sn.z) < 0.95) {
            triggerCrash('🐍 Sss! Watch out for the giant python!');
          }
        }

        // Lumbering Jungle Elephants walking uphill (+Z) towards the player, steering cleanly AROUND trees & jump ramps!
        for (let i = 0; i < state.jungleElephants.length; i++) {
          const el = state.jungleElephants[i];
          if (isJungleLaneBlocked(el.laneIdx, el.z + 9.0) || isJungleLaneBlocked(el.laneIdx, el.z + 4.5) || isPointNearRamp(el.x, el.z + 2.5, 1.2, 2.4)) {
            const cands = [el.laneIdx - 1, el.laneIdx + 1, el.laneIdx - 2, el.laneIdx + 2]
              .filter(l => l >= 0 && l < activeLanes.length);
            for (let c = 0; c < cands.length; c++) {
              if (!isJungleLaneBlocked(cands[c], el.z) && !isJungleLaneBlocked(cands[c], el.z + 4.5) && !isJungleLaneBlocked(cands[c], el.z + 9.5)) {
                el.laneIdx = cands[c];
                break;
              }
            }
          }
          const targetEX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, el.laneIdx))];
          const elDx = targetEX - el.x;
          el.x += elDx * Math.min(1, dt * 4.8);
          if (!isPointNearRamp(el.x, el.z + el.speed * dt, 1.0, 2.0)) {
            el.z += el.speed * dt;
          }
          if (el.z > -855 && el.z < -818) el.z = -818;
          if (el.z > -18) {
            el.z = -state.routeLength + 90;
            el.laneIdx = Math.floor(Math.random() * activeLanes.length);
          }
          el.group.position.set(el.x, getRoadHeight(el.z) + Math.abs(Math.sin(t * 4.4 + el.phase)) * 0.08, el.z);
          el.group.rotation.y = Math.max(-0.48, Math.min(0.48, elDx * 0.24));
          el.group.rotation.x = getRoadSlope(el.z);
          el.trunk.rotation.x = 0.28 + Math.sin(t * 3.5 + el.phase) * 0.22;
          el.earL.rotation.y = 0.4 + Math.sin(t * 4.8 + el.phase) * 0.25;
          el.earR.rotation.y = -0.4 - Math.sin(t * 4.8 + el.phase) * 0.25;
          el.legs.forEach((leg, li) => {
            leg.rotation.x = Math.sin(t * 4.4 + el.phase + (li % 2 === 0 ? 0 : Math.PI)) * 0.35;
          });
          if (airborneHeight < 2.2 && Math.abs(state.bikeX - el.x) < 1.45 && Math.abs(state.bikeZ - el.z) < 1.2) {
            triggerCrash('🐘 Trumpet! Dodge the jungle elephant!');
          }
        }

        // Prowling Jungle Tiger in the final stretch before the temple finish line (weaving cleanly AROUND trees!)
        for (let i = 0; i < state.jungleTigers.length; i++) {
          const tg = state.jungleTigers[i];
          if (isJungleLaneBlocked(tg.laneIdx, tg.z + 5.5) || isJungleLaneBlocked(tg.laneIdx, tg.z + 2.5)) {
            const cands = [tg.laneIdx - 1, tg.laneIdx + 1, tg.laneIdx - 2, tg.laneIdx + 2]
              .filter(l => l >= 0 && l < activeLanes.length);
            for (let c = 0; c < cands.length; c++) {
              if (!isJungleLaneBlocked(cands[c], tg.z + 2.5) && !isJungleLaneBlocked(cands[c], tg.z + 6.5)) {
                tg.laneIdx = cands[c];
                break;
              }
            }
          }
          tg.z += tg.speed * dt;
          if (tg.z > -935) {
            tg.z = -1220;
            tg.laneIdx = Math.floor(Math.random() * activeLanes.length);
          }
          const targetTX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, tg.laneIdx))];
          const tgDx = targetTX - tg.x;
          tg.x += tgDx * Math.min(1, dt * 4.2);
          tg.group.position.set(tg.x, getRoadHeight(tg.z) + Math.abs(Math.sin(t * 9.5 + tg.phase)) * 0.11, tg.z);
          tg.group.rotation.y = Math.max(-0.55, Math.min(0.55, tgDx * 0.28));
          tg.group.rotation.x = getRoadSlope(tg.z);
          tg.tail.rotation.z = Math.sin(t * 8.5 + tg.phase) * 0.35;
          tg.legs.forEach((leg, li) => {
            leg.rotation.x = Math.sin(t * 10.5 + tg.phase + (li % 2 === 0 ? 0 : Math.PI)) * 0.55;
          });
          if (airborneHeight < 1.6 && Math.abs(state.bikeX - tg.x) < 1.25 && Math.abs(state.bikeZ - tg.z) < 1.05) {
            triggerCrash('🐯 Roar! Watch out for the jungle tiger!');
          }
        }

        // Giant Stationary Silverback Gorilla (Gorilla.glb) in the final straight: stays put pounding chest angrily!
        if (state.jungleGorilla) {
          const gor = state.jungleGorilla;
          const distToPlayer = state.bikeZ - gor.z; // Positive while player is approaching from +Z
          const dxPlayer = state.bikeX - gor.x;
          const baseY = getRoadHeight(gor.z);
          if (gor.glbMixer) gor.glbMixer.update(dt);

          if (distToPlayer > 0 && distToPlayer <= 84) {
            if (!gor.warned) {
              gor.warned = true;
              showToast('🦍 Watch out! Giant Angry Gorilla ahead!', 2200);
            }
            const aimYaw = Math.atan2(dxPlayer, Math.max(2.0, distToPlayer)) * 0.45;
            gor.group.rotation.y += (aimYaw - gor.group.rotation.y) * Math.min(1, dt * 6);
            gor.head.rotation.y = aimYaw * 0.5;
          } else {
            gor.group.rotation.y *= 0.92;
            gor.head.rotation.y = Math.sin(t * 3.5) * 0.14;
          }

          gor.pointFinger.visible = false;
          const beat = Math.sin(t * 14.5);
          gor.group.position.set(gor.x, gor.glbMixer ? baseY : (baseY + Math.abs(beat) * 0.08), gor.z);
          gor.armL.rotation.x = -1.08 + beat * 0.42;
          gor.armL.rotation.z = -0.58;
          gor.armR.rotation.x = -1.08 - beat * 0.42;
          gor.armR.rotation.z = 0.58;
          gor.legs[0].rotation.x = 0;
          gor.legs[1].rotation.x = 0;

          if (airborneHeight < 2.2 && Math.abs(state.bikeX - gor.x) < 1.55 && Math.abs(state.bikeZ - gor.z) < 1.45) {
            triggerCrash('🦍 Ooh-ooh! Dodge the Giant Gorilla!');
          }
        }

        // Snapping Crocodiles swimming in the lagoon + Croc Lagoon miss SPLASH respawn!
        if (state.crossRiverMat && state.crossRiverMat.map) {
          state.crossRiverMat.map.offset.x -= dt * 0.35;
        }
        for (let i = 0; i < state.jungleCrocs.length; i++) {
          const cr = state.jungleCrocs[i];
          cr.x += cr.dir * cr.speed * dt;
          if (cr.x > 13) { cr.x = 13; cr.dir = -1; }
          if (cr.x < -13) { cr.x = -13; cr.dir = 1; }
          cr.group.position.set(cr.x, cr.y + Math.sin(t * 3.0 + cr.phase) * 0.08, cr.z);
          cr.group.rotation.y = cr.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          cr.jaw.rotation.x = -Math.max(0, Math.sin(t * 3.8 + cr.phase)) * 0.58;
        }
        // If player goes off the sides of the bridge into the Crocodile Lagoon (-825 -> -850), SPLASH & respawn slowed down on far bank!
        if (!state.riverLaunched && state.bikeZ <= -825 && state.bikeZ >= -850 && Math.abs(state.bikeX) > 3.4 && airborneHeight < 0.85) {
          state.riverLaunched = true;
          state.bikeZ = -856;
          state.bikeY = getRoadHeight(-856);
          state.bikeVelY = 0;
          state.fromRampJump = false;
          state.bikeSpeed = 2.0;
          state.stunTimer = 2.05;
          state.slowTimer = 2.25;
          state.invulnTimer = 2.85;
          camShakeTimer = 0.35;
          camShakeMag = 0.32;
          spawnFxBurst(state.bikeX, state.bikeY + 0.8, -838, [0x2dd4bf, 0x0d9488, 0xccfbf1, 0xffffff], 28, 7.2, 6.4, 0.8, 1.35);
          audio.splash();
          triggerHaptic('heavy');
          triggerSplashScreen();
        }
      }

      // ---- TIRE TRAIL FX (Dirt dust, snow spray, or golden boost sparks) ----
      fxTrailTimer -= dt;
      if (fxTrailTimer <= 0 && airborneHeight < 0.2 && state.bikeSpeed > 6.5) {
        fxTrailTimer = isPedaling ? 0.055 : 0.11;
        const trailCols = state.isMountain
          ? [0xb45309, 0xd97706, 0xa8a29e]
          : (cfg.isSnow ? [0xffffff, 0xe2e8f0, 0xbae6fd] : (isPedaling ? [0xfef08a, 0x38bdf8, 0xffffff] : [0xcbd5e1]));
        spawnFxBurst(state.bikeX, state.bikeY + 0.18, state.bikeZ + 0.72, trailCols, isPedaling ? 3 : 1, 1.8, 1.5, 0.36, 0.72);
      }

      // ---- PUDDLES / ICE PATCHES ----
      if (airborneHeight < 0.4) {
        for (let i = 0; i < state.puddles.length; i++) {
          const p = state.puddles[i];
          if (Math.abs(state.bikeX - p.x) < p.halfW && Math.abs(state.bikeZ - p.z) < p.halfL) {
            if (state.slowTimer <= 0.1) {
              state.slowTimer = 0.85;
              spawnFxBurst(state.bikeX, state.bikeY + 0.25, state.bikeZ, p.isIce ? [0xe0f2fe, 0xbae6fd, 0xffffff] : [0x38bdf8, 0x0284c7, 0xbae6fd], 14, 4.8, 4.2, 0.52, 0.95);
              if (p.isIce) {
                audio.iceSlip();
                showToast('🧊 Slippery Ice!', 900);
              } else {
                audio.splash();
                showToast('💦 Splash!', 900);
              }
              triggerHaptic('light');
            }
          }
        }
      }

      // ---- CARS & SNOW PLOUGHS (with Traffic Gap Sync & Roof-Bounce Landing Physics) ----
      for (let i = 0; i < state.cars.length; i++) {
        const c = state.cars[i];
        const info = getCarPathInfo(c.laneIdx);

        // Traffic "Gap Sync" around speed-bump landing zones + slow gentle roll over speed bumps!
        let speedFactor = 1.0;
        let onSpeedBump = false;
        for (let rIdx = 0; rIdx < state.ramps.length; rIdx++) {
          const r = state.ramps[rIdx];
          if (!r.fullWidth && r.laneIdx !== c.laneIdx) continue;
          if (Math.abs(c.z - r.z) < (c.veh.halfL + 2.2)) {
            onSpeedBump = true;
          }
          if (state.bikeZ > r.z - 2 && state.bikeZ < r.z + 18) {
            if (c.z >= r.z - 29 && c.z <= r.z - 12) {
              if (c.dir < 0) {
                speedFactor = (c.z < r.z - 20) ? 1.6 : 0.5;
              } else {
                speedFactor = (c.z > r.z - 21) ? 1.65 : 0.5;
              }
              break;
            }
          }
        }
        if (onSpeedBump) speedFactor *= 0.52;

        c.s += c.dir * c.speed * speedFactor * dt;
        if (c.s < 0) c.s += info.total;
        if (c.s > info.total) c.s -= info.total;

        const pose = sampleCarPath(c.s, c.laneIdx, c.dir);
        // Smooth 2-axle wheel contact over street speed bumps (cars roll up & down slowly, never jump!)
        let bumpY = 0;
        let bumpPitch = 0;
        if (!state.isMountain && state.ramps.length > 0) {
          const wbHalf = Math.min(1.35, c.veh.halfL * 0.58);
          const zFront = pose.z - c.dir * wbHalf;
          const zRear = pose.z + c.dir * wbHalf;
          let yFront = 0;
          let yRear = 0;
          for (let rIdx = 0; rIdx < state.ramps.length; rIdx++) {
            const r = state.ramps[rIdx];
            if (!r.fullWidth && r.laneIdx !== c.laneIdx) continue;
            if (Math.abs(pose.z - r.z) > wbHalf + 2.1) continue;
            const uF = (zFront - (r.z - 1.925)) / 3.85;
            if (uF > 0 && uF < 1) yFront = Math.max(yFront, Math.sin(uF * Math.PI) * 0.54);
            const uR = (zRear - (r.z - 1.925)) / 3.85;
            if (uR > 0 && uR < 1) yRear = Math.max(yRear, Math.sin(uR * Math.PI) * 0.54);
          }
          bumpY = (yFront + yRear) * 0.5;
          if (yFront > 0 || yRear > 0) {
            bumpPitch = Math.atan2(yFront - yRear, wbHalf * 2);
          }
        }

        c.x = pose.x;
        c.z = pose.z;
        c.rotY = pose.rotY;
        c.veh.group.position.set(pose.x, pose.y + bumpY, pose.z);
        c.veh.group.rotation.y = pose.rotY;
        c.veh.group.rotation.x = pose.slope + bumpPitch;

        c.veh.wheels.forEach(w => { w.rotation.x -= c.speed * speedFactor * dt * 1.8; });
        // Dynamic hill & speed-bump visual feedback: bright red brake lights going downhill or slowing for a speed bump!
        if (c.veh.tailMat) {
          c.veh.tailMat.color.setHex((pose.slope < -0.035 || onSpeedBump) ? 0xff1e1e : 0x991b1b);
        }
        if (pose.slope > 0.04 && Math.random() < dt * 3.5 && Math.abs(state.bikeZ - c.z) < 42) {
          const backSign = c.dir > 0 ? 1 : -1;
          spawnFxBurst(c.x - 0.55 * backSign, pose.y + 0.42, c.z + backSign * (c.veh.halfL + 0.1), [0xcbd5e1, 0x94a3b8], 1, 1.1, 1.4, 0.45, 0.75);
        }
        if (c.veh.beacon) {
          c.veh.beacon.material.color.setHex(Math.floor(t * 7 + i) % 2 === 0 ? 0xfacc15 : 0xf97316);
        }

        if (Math.abs(state.bikeX - c.x) < (c.veh.halfW + 0.32) && Math.abs(state.bikeZ - c.z) < (c.veh.halfL + 0.55)) {
          const onVehicleRoof = state.fromRampJump && airborneHeight >= 0.72 && airborneHeight < 1.85 && Math.abs(state.bikeZ - c.z) < (c.veh.halfL + 0.15);
          if (onVehicleRoof) {
            if (state.roofBounceCooldown <= 0) {
              state.roofBounceCooldown = 0.28;
              state.bikeY = Math.max(state.bikeY, groundY + 1.45);
              state.bikeVelY = 9.0;
              state.bikeSpeed += 3.5;
              state.fromRampJump = true;
              camShakeTimer = 0.16;
              camShakeMag = 0.12;
              spawnFxBurst(state.bikeX, state.bikeY + 0.3, state.bikeZ, [0xfef08a, 0x4ade80, 0x38bdf8, 0xffffff], 18, 5.5, 4.8, 0.6, 1.15);
              audio.ramp();
              triggerHaptic('medium');
              showToast('🤸 Roof Bounce! +Speed', 1250);
            }
          } else if (airborneHeight < 1.35) {
            triggerCrash(c.veh.isPlow ? '🚜 Watch out for the Snow Plough!' : '🚗 Bump! Watch the traffic!');
          }
        }
      }

      // ---- PRAM WALKERS & DOG WALKER (PAVEMENT — never walk through ramps or snowmen) ----
      function isPavementBlocked(laneIdx, zPos) {
        for (let j = 0; j < state.snowmen.length; j++) {
          if (state.snowmen[j].laneIdx === laneIdx && Math.abs(state.snowmen[j].z - zPos) < 2.6) return true;
        }
        for (let j = 0; j < state.ramps.length; j++) {
          if (state.ramps[j].laneIdx === laneIdx && Math.abs(state.ramps[j].z - zPos) < 3.4) return true;
        }
        return false;
      }

      const maxPaveZ = -state.routeLength + 24;
      for (let i = 0; i < state.prams.length; i++) {
        const pr = state.prams[i];
        const nextZ = pr.z + pr.dir * pr.speed * dt;
        if (nextZ > -12) pr.dir = -1;
        else if (nextZ < maxPaveZ) pr.dir = 1;
        else if (isPavementBlocked(pr.laneIdx, nextZ + pr.dir * 1.1)) pr.dir = -pr.dir;
        else pr.z = nextZ;
        const py = getRoadHeight(pr.z) + 0.14;
        pr.obj.group.position.set(pr.x, py, pr.z);
        pr.obj.group.rotation.y = pr.dir > 0 ? 0 : Math.PI;
        const sw = Math.sin(t * 7 + i) * 0.45;
        pr.obj.parent.legL.rotation.x = sw;
        pr.obj.parent.legR.rotation.x = -sw;

        if (airborneHeight < 1.1 && Math.abs(state.bikeX - pr.x) < 0.95 && Math.abs(state.bikeZ - pr.z) < 1.35) {
          triggerCrash('👶 Careful around the pram!');
        }
      }

      if (state.dogWalker) {
        const dw = state.dogWalker;
        const nextZ = dw.z + dw.dir * dw.speed * dt;
        if (nextZ > -12) dw.dir = -1;
        else if (nextZ < maxPaveZ) dw.dir = 1;
        else if (isPavementBlocked(dw.laneIdx, nextZ + dw.dir * 1.2)) dw.dir = -dw.dir;
        else dw.z = nextZ;
        const dy = getRoadHeight(dw.z) + 0.14;
        dw.obj.group.position.set(dw.x, dy, dw.z);
        dw.obj.group.rotation.y = dw.dir > 0 ? 0 : Math.PI;
        const sw = Math.sin(t * 8) * 0.45;
        dw.obj.walker.legL.rotation.x = sw;
        dw.obj.walker.legR.rotation.x = -sw;
        dw.obj.pup.tailPivot.rotation.z = Math.sin(t * 16) * 0.4;

        if (airborneHeight < 1.0 && Math.abs(state.bikeX - dw.x) < 0.95 && Math.abs(state.bikeZ - dw.z) < 1.45) {
          triggerCrash('🐶 Woof! Mind the puppy!');
        }
      }

      // ---- SNOWMEN (SNOW LEVELS) ----
      for (let i = 0; i < state.snowmen.length; i++) {
        const sm = state.snowmen[i];
        if (airborneHeight < 1.25 && Math.abs(state.bikeX - sm.x) < 0.95 && Math.abs(state.bikeZ - sm.z) < 0.95) {
          triggerCrash('⛄ Splat! Watch the snowman!');
        }
      }

      // ---- MOUNTAIN TRAIL TREES & UPHILL TREKKERS (Trekkers sidestep around dirt ramps & trees!) ----
      if (state.isMountain) {
        function isTrailPointNearRamp(xPos, zPos, padX = 1.15, padZ = 2.6) {
          for (let j = 0; j < state.ramps.length; j++) {
            const r = state.ramps[j];
            if (Math.abs(xPos - r.x) < (r.halfW || 1.6) + padX && Math.abs(zPos - r.z) < (r.halfL || 3.0) + padZ) {
              return true;
            }
          }
          for (let j = 0; j < state.fallenLogs.length; j++) {
            const lg = state.fallenLogs[j];
            if (Math.abs(xPos - lg.x) < (lg.halfW || 2.2) + padX && Math.abs(zPos - lg.z) < 1.0 + padZ) {
              return true;
            }
          }
          return false;
        }
        function isTrailLaneBlocked(laneIdx, zPos) {
          const lx = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, laneIdx))];
          if (isTrailPointNearRamp(lx, zPos, 1.2, 3.2)) return true;
          for (let j = 0; j < state.trailTrees.length; j++) {
            if (state.trailTrees[j].laneIdx === laneIdx && Math.abs(state.trailTrees[j].z - zPos) < 2.8) return true;
          }
          return false;
        }

        for (let i = 0; i < state.trailTrees.length; i++) {
          const tr = state.trailTrees[i];
          const hitH = tr.kind === 'rock' ? 1.35 : 2.2;
          if (airborneHeight < hitH && Math.abs(state.bikeX - tr.x) < 1.05 && Math.abs(state.bikeZ - tr.z) < 1.05) {
            triggerCrash(
              tr.kind === 'cactus'
                ? '🌵 Ouch! Dodge the cacti!'
                : (tr.kind === 'rock' ? '🪨 Bump! Watch out for the boulders!' : (tr.kind === 'palm' ? '🌴 Bonk! Dodge the palm trees!' : '🌲 Bonk! Dodge the pine trees!'))
            );
          }
        }

        // ---- FALLEN TREES (MOUNTAIN RACE — steer around or jump over!) ----
        for (let i = 0; i < state.fallenLogs.length; i++) {
          const lg = state.fallenLogs[i];
          if (airborneHeight < 1.15 && Math.abs(state.bikeX - lg.x) < lg.halfW && Math.abs(state.bikeZ - lg.z) < 0.85) {
            triggerCrash('🪵 Watch out for the fallen tree!');
          }
        }

        // ---- GRIZZLY BEAR WALKING UPHILL TOWARDS THE PLAYER ON MOUNTAIN RACE ----
        if (state.trailBear) {
          const br = state.trailBear;
          // Sidestep well ahead of trees or jump ramps so the bear always walks AROUND jumps!
          if (isTrailLaneBlocked(br.laneIdx, br.z + 5.5) || isTrailLaneBlocked(br.laneIdx, br.z + 10.0) || isTrailPointNearRamp(br.x, br.z + 2.5, 1.1, 2.2)) {
            const cands = [br.laneIdx - 1, br.laneIdx + 1, br.laneIdx - 2, br.laneIdx + 2, br.laneIdx - 3, br.laneIdx + 3]
              .filter(l => l >= 0 && l < activeLanes.length);
            for (let c = 0; c < cands.length; c++) {
              if (!isTrailLaneBlocked(cands[c], br.z) && !isTrailLaneBlocked(cands[c], br.z + 5.5) && !isTrailLaneBlocked(cands[c], br.z + 10.0)) {
                br.laneIdx = cands[c];
                break;
              }
            }
          }
          const targetBrX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, br.laneIdx))];
          br.x += (targetBrX - br.x) * Math.min(1, dt * 5.2);
          if (!isTrailPointNearRamp(br.x, br.z + br.speed * dt, 0.95, 1.8)) {
            br.z += br.speed * dt;
          }
          if (br.z > -14) br.z = -state.routeLength + 50;
          const brY = getRoadHeight(br.z);
          br.group.position.set(br.x, brY + Math.abs(Math.sin(t * 5.2)) * 0.08, br.z);
          br.group.rotation.y = 0; // Facing uphill (+Z) toward the player
          br.group.rotation.x = getRoadSlope(br.z);
          br.head.rotation.y = Math.sin(t * 2.5) * 0.16;
          br.legs.forEach((leg, idx) => {
            leg.rotation.x = Math.sin(t * 5.2 + (idx % 2 === 0 ? 0 : Math.PI)) * 0.45;
          });
          if (!br.warned && state.bikeZ < br.z + 75 && state.bikeZ > br.z) {
            br.warned = true;
            showToast('🐻 Watch out! Grizzly bear walking up the trail ahead!', 2200);
          }
          if (airborneHeight < 1.85 && Math.abs(state.bikeX - br.x) < 1.35 && Math.abs(state.bikeZ - br.z) < 1.15) {
            triggerCrash('🐻 Watch out for the grizzly bear!');
          }
        }

        for (let i = 0; i < state.hikers.length; i++) {
          const hk = state.hikers[i];
          if (typeof hk.rotY !== 'number') hk.rotY = 0;
          const lookMidZ = hk.z + 5.5;
          const lookFarZ = hk.z + 10.5;
          if (isTrailLaneBlocked(hk.laneIdx, lookMidZ) || isTrailLaneBlocked(hk.laneIdx, lookFarZ) || isTrailPointNearRamp(hk.x, hk.z + 2.2, 0.95, 2.0)) {
            const cands = [hk.laneIdx - 1, hk.laneIdx + 1, hk.laneIdx - 2, hk.laneIdx + 2, hk.laneIdx - 3, hk.laneIdx + 3]
              .filter(l => l >= 0 && l < activeLanes.length);
            for (let c = 0; c < cands.length; c++) {
              if (!isTrailLaneBlocked(cands[c], hk.z) && !isTrailLaneBlocked(cands[c], lookMidZ) && !isTrailLaneBlocked(cands[c], lookFarZ)) {
                hk.laneIdx = cands[c];
                break;
              }
            }
          }
          const targetHkX = activeLanes[Math.max(0, Math.min(activeLanes.length - 1, hk.laneIdx))];
          const dxLane = targetHkX - hk.x;
          const maxStep = 3.2 * dt;
          let targetRotY = 0;
          if (Math.abs(dxLane) <= maxStep) {
            hk.x = targetHkX;
          } else {
            hk.x += Math.sign(dxLane) * maxStep;
            targetRotY = Math.sign(dxLane) * (Math.PI / 4); // Smooth 45-degree turn while changing lanes!
          }
          hk.rotY += (targetRotY - hk.rotY) * Math.min(1, dt * 8);
          if (!isTrailPointNearRamp(hk.x, hk.z + 1.4, 0.85, 1.6) && !isTrailLaneBlocked(hk.laneIdx, hk.z + 1.2)) {
            hk.z += hk.speed * dt;
          }
          if (hk.z > -14) hk.z = -state.routeLength + 34;
          hk.char.group.position.set(hk.x, getRoadHeight(hk.z), hk.z);
          const hkDz = state.bikeZ - hk.z;
          const hkVis = (hkDz >= -18 && hkDz <= 240);
          hk.char.group.visible = hkVis;
          if (hkVis) {
            hk.char.group.rotation.y = hk.rotY;
            const sw = Math.sin(t * 6.5 + hk.phase) * 0.5;
            hk.char.legL.rotation.x = sw;
            hk.char.legR.rotation.x = -sw;
            hk.char.armL.rotation.x = -sw * 0.7;
            hk.char.armR.rotation.x = sw * 0.7;
          }

          if (airborneHeight < 1.4 && Math.abs(state.bikeX - hk.x) < 0.92 && Math.abs(state.bikeZ - hk.z) < 1.05) {
            triggerCrash('🥾 Excuse me! Dodge the trekkers!');
          }
        }

        // ---- 3 AI MOUNTAIN RACE COMPETITORS (smooth downhill & lane changes) ----
        if (state.isMountainRace && state.aiRacers.length > 0) {
          function isAiLaneBlocked(laneIdx, zPos, lookAhead) {
            for (let j = 0; j < state.trailTrees.length; j++) {
              const tr = state.trailTrees[j];
              if (tr.laneIdx === laneIdx && tr.z < zPos + 1.2 && tr.z > zPos - lookAhead) return true;
            }
            for (let j = 0; j < state.hikers.length; j++) {
              const hk = state.hikers[j];
              if (hk.laneIdx === laneIdx && hk.z < zPos + 1.2 && hk.z > zPos - (lookAhead * 0.85)) return true;
            }
            for (let j = 0; j < state.fallenLogs.length; j++) {
              const lg = state.fallenLogs[j];
              if (lg.lanes.includes(laneIdx) && lg.z < zPos + 1.5 && lg.z > zPos - lookAhead) return true;
            }
            for (let j = 0; j < state.jungleSnakes.length; j++) {
              const sn = state.jungleSnakes[j];
              if (sn.lanes.includes(laneIdx) && sn.z < zPos + 1.5 && sn.z > zPos - lookAhead) return true;
            }
            if (state.trailBear) {
              const br = state.trailBear;
              if (br.z < zPos + 1.5 && br.z > zPos - lookAhead && Math.abs(activeLanes[laneIdx] - br.x) < 2.2) return true;
            }
            return false;
          }

          let aheadCount = 0;
          for (let i = 0; i < state.aiRacers.length; i++) {
            const ai = state.aiRacers[i];
            if (!ai.finished) {
              ai.laneCooldown = Math.max(0, (ai.laneCooldown || 0) - dt);
              ai.stunTimer = Math.max(0, (ai.stunTimer || 0) - dt);
              ai.invulnTimer = Math.max(0, (ai.invulnTimer || 0) - dt);

              // Guide AI racers cleanly onto the river jump ramp / Jungle wooden bridge!
              if (state.isCanyon && !ai.airborne && ai.z < -830 && ai.z > -876 && ai.laneIdx !== state.riverJumpLane && ai.laneCooldown <= 0) {
                ai.laneIdx += Math.sign(state.riverJumpLane - ai.laneIdx);
                ai.laneCooldown = 0.45;
              }
              const onJungleBridgeApproach = state.isJungle && ai.z < -755 && ai.z > -855;
              if (onJungleBridgeApproach && !ai.airborne && (ai.laneIdx < 2 || ai.laneIdx > 3) && ai.laneCooldown <= 0) {
                ai.laneIdx += ai.laneIdx < 2 ? 1 : -1;
                ai.laneCooldown = 0.22;
              }

              // Look ahead for obstacles (only change lanes when grounded, not stunned, and not crossing the Jungle bridge!)
              const lookDist = (state.isCanyon && ai.difficulty === 'expert') ? 23.5 : (ai.difficulty === 'expert' ? 19.5 : 14.5);
              if (!onJungleBridgeApproach && !ai.airborne && ai.stunTimer <= 0 && ai.laneCooldown <= 0 && isAiLaneBlocked(ai.laneIdx, ai.z, lookDist)) {
                const cands = [ai.laneIdx - 1, ai.laneIdx + 1, ai.laneIdx - 2, ai.laneIdx + 2]
                  .filter(l => l >= 0 && l < activeLanes.length);
                for (let c = 0; c < cands.length; c++) {
                  if (!isAiLaneBlocked(cands[c], ai.z, lookDist)) {
                    ai.laneIdx = cands[c];
                    ai.laneCooldown = 0.7;
                    break;
                  }
                }
              }

              // Organic pace calibrated so Canyon Expert finishes right around 38.1s
              const paceWave = 1.0 + Math.sin(t * 0.9 + ai.phase) * 0.032;
              const totalRaceDist = state.routeLength + 4;
              const expectedZ = 4 - (state.elapsedTime / Math.max(1, ai.targetTime)) * totalRaceDist;
              const paceCorr = Math.max(0.92, Math.min(1.08, 1.0 + (ai.z - expectedZ) * 0.014));
              const targetSpd = ai.stunTimer > 0 ? 3.5 : (ai.baseSpeed * paceWave * paceCorr);
              ai.speed += (targetSpd - ai.speed) * Math.min(1, dt * 3.5);
              ai.z -= ai.speed * dt;

              // Dirt ramp jumps for AI racers (including Mega Canyon Cliff Jump!)
              for (let rIdx = 0; rIdx < state.ramps.length; rIdx++) {
                const r = state.ramps[rIdx];
                if (!ai.usedRamps.has(rIdx) && Math.abs(ai.x - r.x) < 1.55 && Math.abs(ai.z - r.z) < 2.6) {
                  ai.usedRamps.add(rIdx);
                  if (r.isMegaCliff) {
                    ai.velY = 18.5;
                    ai.speed = Math.max(ai.speed, 30.0);
                    ai.airborne = true;
                  } else if (r.isRiverJump || r.isLagoonJump) {
                    ai.riverJumped = true;
                    ai.velY = r.isLagoonJump ? 10.6 : 15.2;
                    ai.speed = Math.max(ai.speed, 30.0);
                    ai.airborne = true;
                  } else {
                    ai.velY = 12.6;
                    ai.airborne = true;
                  }
                }
              }
              if (state.isCanyon && !ai.cliffJumped && ai.z <= -416) {
                ai.cliffJumped = true;
                ai.velY = 18.5;
                ai.speed = Math.max(ai.speed, 30.0);
                ai.airborne = true;
              }
              if (state.isCanyon && !ai.riverJumped && ai.z <= -881 && ai.z >= -905 && !ai.airborne) {
                ai.riverJumped = true;
                ai.z = -909;
                ai.y = getRoadHeight(-909);
                ai.velY = 0;
                ai.speed = 2.5;
                ai.stunTimer = 1.0;
                ai.invulnTimer = 1.8;
              }
              if (state.isJungle && !ai.riverJumped && ai.z <= -825 && ai.z >= -850 && Math.abs(ai.x) > 3.4 && !ai.airborne) {
                ai.riverJumped = true;
                ai.z = -856;
                ai.y = getRoadHeight(-856);
                ai.velY = 0;
                ai.speed = 2.5;
                ai.stunTimer = 1.6;
                ai.invulnTimer = 2.2;
              }

              // Slower, buttery-smooth lane transitions
              const aiTargetX = activeLanes[ai.laneIdx];
              const aiDx = aiTargetX - ai.x;
              const maxLatStep = 4.2 * dt;
              const latStep = Math.max(-maxLatStep, Math.min(maxLatStep, aiDx * Math.min(1, dt * 3.8)));
              ai.x += latStep;

              // Smooth ground hugging (including arched Jungle bridge deck, zero downhill micro-bouncing!)
              const aiBridgeInfo = getJungleBridgeInfo(ai.x, ai.z);
              const aiGroundY = getRoadHeight(ai.z) + aiBridgeInfo.height;
              if (ai.airborne) {
                ai.velY -= 24.0 * dt;
                ai.y += ai.velY * dt;
                if (ai.y <= aiGroundY) {
                  ai.y = aiGroundY;
                  ai.velY = 0;
                  ai.airborne = false;
                }
              } else {
                ai.y = aiGroundY;
                ai.velY = 0;
              }

              // AI crash detection against pine trees, fallen logs, trekkers, and bear!
              const aiAirH = Math.max(0, ai.y - aiGroundY);
              if (ai.invulnTimer <= 0) {
                let aiHit = false;
                if (aiAirH < 2.0) {
                  for (let j = 0; j < state.trailTrees.length; j++) {
                    const tr = state.trailTrees[j];
                    if (Math.abs(ai.x - tr.x) < 0.95 && Math.abs(ai.z - tr.z) < 0.95) { aiHit = true; break; }
                  }
                }
                if (!aiHit && aiAirH < 1.15) {
                  for (let j = 0; j < state.fallenLogs.length; j++) {
                    const lg = state.fallenLogs[j];
                    if (Math.abs(ai.x - lg.x) < lg.halfW && Math.abs(ai.z - lg.z) < 0.85) { aiHit = true; break; }
                  }
                }
                if (!aiHit && aiAirH < 1.35) {
                  for (let j = 0; j < state.hikers.length; j++) {
                    const hk = state.hikers[j];
                    if (Math.abs(ai.x - hk.x) < 0.9 && Math.abs(ai.z - hk.z) < 0.95) { aiHit = true; break; }
                  }
                }
                if (!aiHit && state.trailBear && aiAirH < 1.8) {
                  const br = state.trailBear;
                  if (Math.abs(ai.x - br.x) < 1.3 && Math.abs(ai.z - br.z) < 1.1) aiHit = true;
                }
                if (aiHit) {
                  ai.stunTimer = 0.85;
                  ai.invulnTimer = 1.7;
                  ai.speed = 4.0;
                  if (Math.abs(state.bikeZ - ai.z) < 60) {
                    spawnFxBurst(ai.x, ai.y + 1.0, ai.z, [0xfef08a, 0xf97316, 0xffffff], 10, 4.5, 4.2, 0.5, 1.0);
                  }
                }
              }

              const aiSlope = aiBridgeInfo.onBridge ? aiBridgeInfo.slope : getRoadSlope(ai.z);
              const targetRotZ = Math.max(-0.24, Math.min(0.24, -aiDx * 0.085));
              const targetRotY = Math.max(-0.34, Math.min(0.34, -aiDx * 0.14));
              const targetRotX = ai.airborne
                ? Math.max(-0.35, Math.min(0.38, ai.velY * 0.035))
                : aiSlope;
              ai.rotZ += (targetRotZ - ai.rotZ) * Math.min(1, dt * 7);
              ai.rotY += (targetRotY - (ai.rotY || 0)) * Math.min(1, dt * 10);
              ai.rotX += (targetRotX - ai.rotX) * Math.min(1, dt * 8);

              ai.rig.group.position.set(ai.x, ai.y, ai.z);
              ai.rig.group.rotation.z = ai.rotZ;
              ai.rig.group.rotation.y = ai.rotY;
              ai.rig.group.rotation.x = ai.rotX;
              ai.rig.group.visible = ai.invulnTimer <= 0 || Math.floor(t * 16) % 2 === 0;

              const wSpin = Math.min(0.24, ai.speed * dt * 1.15);
              ai.rig.bike.frontWheel.rotation.x -= wSpin;
              ai.rig.bike.backWheel.rotation.x -= wSpin;
              const pPh = t * 12 + ai.phase;
              animateBikePedalingIK(ai.rig.rider, ai.rig.bike, pPh, ai.airborne ? 0.5 : 0, dt);

              if (ai.z <= -state.routeLength) {
                ai.finished = true;
                ai.finishTime = state.elapsedTime;
              }
            }
            if (ai.finished || ai.z < state.bikeZ) aheadCount++;
          }
          const place = aheadCount + 1;
          const placeStr = place === 1 ? '🥇 1st/4' : (place === 2 ? '🥈 2nd/4' : (place === 3 ? '🥉 3rd/4' : '🏁 4th/4'));
          ui.hudLevel.textContent = placeStr;
        }
      }

      // Distance-cull far-away scenery (240m ahead on races, 165m ahead on hilly streets — zero pop-in!)
      if (state.cullableTrees && state.cullableTrees.length > 0) {
        const maxAhead = state.isJungle ? 195 : (state.isMountain ? 240 : 165);
        for (let i = 0; i < state.cullableTrees.length; i++) {
          const ct = state.cullableTrees[i];
          const dz = state.bikeZ - ct.position.z;
          ct.visible = (dz >= -18 && dz <= maxAhead);
        }
      }

      // ---- FINISH LINE STAR & CHEERING FRIENDS ----
      if (state.schoolStar) {
        state.schoolStar.rotation.y = t * 2.4;
      }
      for (let i = 0; i < state.schoolFriends.length; i++) {
        const fr = state.schoolFriends[i];
        if (fr.glbMixer) {
          fr.char.group.position.y = fr.baseY;
          fr.glbMixer.update(dt);
        } else {
          const hop = Math.abs(Math.sin(t * 5.2 + fr.phase)) * 0.35;
          fr.char.group.position.y = fr.baseY + hop;
          fr.char.armL.rotation.z = -2.3 + Math.sin(t * 9 + fr.phase) * 0.35;
          fr.char.armR.rotation.z = 2.3 - Math.sin(t * 9 + fr.phase) * 0.35;
        }
      }
      for (let i = 0; i < state.windowWavers.length; i++) {
        const ww = state.windowWavers[i];
        ww.armPivot.rotation.z = -ww.armSide * (0.35 + Math.sin(t * 7.8 + ww.phase) * 0.42);
        ww.group.position.y = ww.baseY + Math.sin(t * 4.2 + ww.phase) * 0.045;
      }

      // ---- HUD PROGRESS BAR, SPEEDOMETER & SPEED LINES ----
      const distDone = Math.max(0, Math.min(state.routeLength, -state.bikeZ));
      const pct = (distDone / state.routeLength) * 100;
      ui.streetProgFill.style.width = `${pct.toFixed(1)}%`;
      ui.streetDistLabel.textContent = `${Math.max(0, Math.ceil(state.routeLength - distDone))}m`;

      const kmh = Math.round(state.bikeSpeed * 2.4);
      if (hudSpeedEl) {
        hudSpeedEl.textContent = `⚡ ${kmh} km/h`;
        hudSpeedEl.classList.toggle('fast', kmh >= 34);
      }
      if (speedLinesEl) {
        speedLinesEl.style.opacity = '0';
      }

      // ---- CAMERA, DYNAMIC SPEED FOV, SHAKE, LIGHTING & SKY FOLLOW ----
      const targetFov = 56 + Math.max(0, Math.min(11, (state.bikeSpeed - 9) * 0.65)) + (airborneHeight > 0.3 ? 3.5 : 0);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
        camera.updateProjectionMatrix();
      }

      let sx = 0, sy = 0;
      if (camShakeTimer > 0) {
        camShakeTimer = Math.max(0, camShakeTimer - dt);
        const decay = camShakeTimer / 0.32;
        sx = (Math.random() - 0.5) * camShakeMag * decay;
        sy = (Math.random() - 0.5) * camShakeMag * decay;
      }

      const camTargetX = state.bikeX * 0.62;
      const camTargetY = state.bikeY + (state.isMountain ? 5.6 : 4.9);
      const camTargetZ = state.bikeZ + (state.isMountain ? 9.2 : 8.4);
      camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 8) + sx;
      camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 7) + sy;
      camera.position.z = camTargetZ;
      camera.lookAt(state.bikeX * 0.42, state.bikeY + (state.isMountain ? -0.6 : 1.4), state.bikeZ - 13);

      dirLight.position.set(state.bikeX + 16, state.bikeY + 30, state.bikeZ + 18);
      dirLight.target.position.set(state.bikeX, state.bikeY, state.bikeZ - 8);
      skyGroup.position.set(0, state.bikeY, state.bikeZ);

      if (snowParticles.visible) {
        updateSnowParticles(dt, state.bikeX, state.bikeY, state.bikeZ - 8);
      }

      // ---- FINISH LINE CHECK ----
      if (state.bikeZ <= -state.routeLength) {
        finishLevel(true);
      }
    }

    // =========================================================================
    // 13. MAIN RENDER LOOP, RESIZE HANDLER & INITIAL BOOT
    // =========================================================================
    let lastTs = performance.now();

    // Expose lightweight performance telemetry for profiling draw calls & triangle counts across levels
    window.__perfStats = () => ({
      mode: state.mode,
      level: LEVELS[state.levelIndex] ? LEVELS[state.levelIndex].name : 'menu',
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      cullableCount: state.cullableTrees ? state.cullableTrees.length : 0
    });

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const t = now * 0.001;

      if (state.mode === 'house') {
        updateHouse(dt, t);
        if (speedLinesEl) speedLinesEl.style.opacity = '0';
        if (Math.abs(camera.fov - 56) > 0.1) {
          camera.fov += (56 - camera.fov) * Math.min(1, dt * 6);
          camera.updateProjectionMatrix();
        }
      } else if (state.mode === 'street') {
        updateStreet(dt, t);
      } else if (state.mode === 'result') {
        if (speedLinesEl) speedLinesEl.style.opacity = '0';
        if (state.schoolStar) state.schoolStar.rotation.y = t * 2.6;
        for (let i = 0; i < state.schoolFriends.length; i++) {
          const fr = state.schoolFriends[i];
          if (fr.glbMixer) {
            fr.char.group.position.y = fr.baseY;
            fr.glbMixer.update(dt);
          } else {
            fr.char.group.position.y = fr.baseY + Math.abs(Math.sin(t * 6 + fr.phase)) * 0.4;
            fr.char.armL.rotation.z = -2.35 + Math.sin(t * 9.5 + fr.phase) * 0.4;
            fr.char.armR.rotation.z = 2.35 - Math.sin(t * 9.5 + fr.phase) * 0.4;
          }
        }
        for (let i = 0; i < state.windowWavers.length; i++) {
          const ww = state.windowWavers[i];
          ww.armPivot.rotation.z = -ww.armSide * (0.35 + Math.sin(t * 8.6 + ww.phase) * 0.46);
          ww.group.position.y = ww.baseY + Math.sin(t * 5.0 + ww.phase) * 0.055;
        }
        // Animate 3D Mountain Race Podium riders & cute puppy running around the podium!
        if (state.podiumScene) {
          const ps = state.podiumScene;
          for (let i = 0; i < ps.riders.length; i++) {
            const pr = ps.riders[i];
            if (pr.glbMixer) {
              pr.char.group.position.y = pr.baseY;
              pr.glbMixer.update(dt);
            } else {
              const cheerHop = Math.abs(Math.sin(t * 5.6 + pr.phase)) * (pr.isPlayer ? 0.28 : 0.16);
              pr.char.group.position.y = pr.baseY + cheerHop;
              pr.char.armL.rotation.z = -2.45 + Math.sin(t * 10 + pr.phase) * 0.35;
              pr.char.armR.rotation.z = 2.45 - Math.sin(t * 10 + pr.phase) * 0.35;
            }
          }
          if (ps.puppy) {
            const angle = t * 1.9;
            const rx = 4.2;
            const rz = 2.55;
            const px = Math.cos(angle) * rx;
            const pz = Math.sin(angle) * rz;
            const tx = -Math.sin(angle) * rx;
            const tz = Math.cos(angle) * rz;
            ps.puppy.group.position.set(px, 0.04 + Math.abs(Math.sin(t * 15)) * 0.14, pz);
            ps.puppy.group.rotation.y = Math.atan2(tx, tz);
            if (ps.puppy.glbModel) {
              ps.puppy.glbModel.rotation.z = Math.sin(t * 15) * 0.09;
              if (ps.puppy.glbUniforms) {
                ps.puppy.glbUniforms.forEach(u => {
                  u.uTime.value = t;
                  u.uMove.value = 1.0;
                  u.uWagSpeed.value = 18.0;
                });
              }
            } else {
              ps.puppy.tailPivot.rotation.z = Math.sin(t * 22) * 0.6;
              ps.puppy.legs.forEach((leg, idx) => {
                leg.rotation.x = Math.sin(t * 18 + (idx % 2 === 0 ? 0 : Math.PI)) * 0.6;
              });
            }
          }
          camera.position.x = ps.centerX + Math.sin(t * 0.35) * 3.4;
          camera.position.y = ps.centerY + 4.6;
          camera.position.z = ps.centerZ + 11.6;
          camera.lookAt(ps.centerX, ps.centerY + 3.65, ps.centerZ);
        }
        if (state.fireworksActive) {
          state.fireworkSpawnTimer -= dt;
          if (state.fireworkSpawnTimer <= 0) {
            state.fireworkSpawnTimer = 0.55 + Math.random() * 0.45;
            const cfg = LEVELS[state.levelIndex];
            const baseZ = -cfg.routeLength;
            const baseY = getRoadHeight(baseZ);
            spawnFireworkBurst(
              (Math.random() - 0.5) * 14,
              baseY + 9.5 + Math.random() * 6.5,
              baseZ - 2 - Math.random() * 6
            );
          }
          updateFireworks(dt);
        }
      } else if (state.mode === 'menu') {
        if (speedLinesEl) speedLinesEl.style.opacity = '0';
        camera.position.x = Math.sin(t * 0.22) * 2.4;
        camera.lookAt(0, 0.5, 0.5);
      }

      cloudRing.rotation.y = t * 0.015;
      updateFxParticles(dt);

      renderer.render(scene, camera);
      if (Math.floor(now / 500) !== window.__lastPerfTick) {
        window.__lastPerfTick = Math.floor(now / 500);
        document.body.dataset.perf = JSON.stringify(window.__perfStats());
      }
    }

    function handleResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getSafePixelRatio());
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', handleResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
    }

    renderer.domElement.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      if (state.mode === 'house' || state.mode === 'street') {
        togglePause(true);
      }
    });

    // Boot into Menu with live 3D house preview
    returnToMenu();
    requestAnimationFrame(animate);
  })();
