function parseNum(v) {
  if (!v) return NaN;
  return Number(String(v).trim().replace(",", "."));
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function getHeightMeters() {
  const unit = document.getElementById("heightUnit").value;

  if (unit === "cm") {
    const cm = parseNum(document.getElementById("heightCm").value);
    if (!(cm > 0)) return NaN;
    return cm / 100;
  }

  // ft/in
  const ft = parseNum(document.getElementById("heightFt").value);
  const inch = parseNum(document.getElementById("heightIn").value);
  if (!(ft >= 0) || !(inch >= 0)) return NaN;

  const totalInches = (ft * 12) + inch;
  if (!(totalInches > 0)) return NaN;

  return totalInches * 0.0254;
}

function getWeightKg() {
  const unit = document.getElementById("weightUnit").value;
  const w = parseNum(document.getElementById("weight").value);
  if (!(w > 0)) return NaN;

  return unit === "kg" ? w : w * 0.45359237;
}

function syncHeightUI() {
  const unit = document.getElementById("heightUnit").value;
  const cmWrap = document.getElementById("heightCmWrap");
  const ftinWrap = document.getElementById("heightFtinWrap");

  if (unit === "cm") {
    cmWrap.style.display = "";
    ftinWrap.style.display = "none";
  } else {
    cmWrap.style.display = "none";
    ftinWrap.style.display = "";
  }
}

document.getElementById("heightUnit").addEventListener("change", syncHeightUI);

document.getElementById("calc").addEventListener("click", () => {
  const hM = getHeightMeters();
  const wKg = getWeightKg();
  const out = document.getElementById("result");

  if (!(hM > 0) || !(wKg > 0)) {
    out.textContent = "Please enter a valid height and weight.";
    return;
  }

  const bmi = wKg / (hM * hM);
  out.textContent = `BMI: ${bmi.toFixed(1)} (${bmiCategory(bmi)})`;
});

// initialise UI on load
syncHeightUI();
