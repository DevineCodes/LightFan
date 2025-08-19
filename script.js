(() => {
  const body = document.body;
  const lightSwitch = document.getElementById('lightSwitch');
  const fanSwitch = document.getElementById('fanSwitch');

  function updateLightState(isOn) {
    body.classList.toggle('light-on', isOn);
  }

  function updateFanState(isOn) {
    body.classList.toggle('fan-on', isOn);
  }

  function restoreFromLocalStorage() {
    try {
      const stored = JSON.parse(localStorage.getItem('switchStates') || '{}');
      if (typeof stored.light === 'boolean') lightSwitch.checked = stored.light;
      if (typeof stored.fan === 'boolean') fanSwitch.checked = stored.fan;
    } catch (_) {
      // ignore
    }
    updateLightState(lightSwitch.checked);
    updateFanState(fanSwitch.checked);
  }

  function persistToLocalStorage() {
    try {
      const payload = { light: lightSwitch.checked, fan: fanSwitch.checked };
      localStorage.setItem('switchStates', JSON.stringify(payload));
    } catch (_) {
      // ignore
    }
  }

  lightSwitch.addEventListener('change', () => {
    updateLightState(lightSwitch.checked);
    persistToLocalStorage();
  });

  fanSwitch.addEventListener('change', () => {
    updateFanState(fanSwitch.checked);
    persistToLocalStorage();
  });

  restoreFromLocalStorage();
})();

