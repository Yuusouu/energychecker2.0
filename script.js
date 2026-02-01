// DOM Elements
const energyForm = document.getElementById("energyForm");
const usageInput = document.getElementById("usage");
const outputDiv = document.getElementById("output");

// Constants
const AVG_USAGE = 300; // Example benchmark (kWh/month)

// Event Listener for Form Submission
energyForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  // Input Validation
  const usageValue = parseFloat(usageInput.value.trim());
  if (isNaN(usageValue) || usageValue <= 0) {
    showError("Please enter a valid positive number for energy usage.");
    return;
  }

  // Clear previous results and show loading
  clearResults();
  showLoading();

  try {
    // Simulate async processing (for future API integration)
    await new Promise(resolve => setTimeout(resolve, 500));

    // Perform analysis
    const result = analyzeEnergyUsage(usageValue);

    // Display results with animation
    displayResults(result);
  } catch (error) {
    console.error("Error analyzing energy usage:", error);
    showError("An error occurred while analyzing your energy usage. Please try again.");
  } finally {
    hideLoading();
  }
});


function analyzeEnergyUsage(usage) {
  let rule, conclusion, explanation, status;

  if (usage > AVG_USAGE * 1.2) {
    rule = "If usage > 20% above average, recommend efficiency.";
    conclusion = "Your energy usage is high.";
    explanation = `Your usage (${usage} kWh) is above the benchmark (${AVG_USAGE} kWh). Consider switching to LED bulbs, using energy-efficient appliances, or implementing smart home automation.`;
    status = "high";
  } else if (usage > AVG_USAGE * 0.8) {
    rule = "If usage is within 20% of average, usage is acceptable.";
    conclusion = "Your energy usage is within a reasonable range.";
    explanation = `Your usage (${usage} kWh) is close to the benchmark (${AVG_USAGE} kWh). Keep maintaining efficient habits and consider small optimizations.`;
    status = "normal";
  } else {
    rule = "If usage < 20% below average, usage is excellent.";
    conclusion = "Your energy usage is excellent!";
    explanation = `Your usage (${usage} kWh) is below the benchmark (${AVG_USAGE} kWh). You're doing great! Consider sharing your energy-saving tips with others.`;
    status = "excellent";
  }

  return { rule, conclusion, explanation, status };
}


function displayResults(result) {
  const statusIcon = getStatusIcon(result.status);
  const statusColor = getStatusColor(result.status);

  outputDiv.innerHTML = `
    <div class="result-card" style="border-left-color: ${statusColor};">
      <div class="result-header">
        ${statusIcon}
        <h3 style="color: ${statusColor};">${result.conclusion}</h3>
      </div>
      <div class="result-content">
        <p><strong>Rule Applied:</strong> ${result.rule}</p>
        <p><strong>Analysis:</strong> ${result.explanation}</p>
      </div>
    </div>
  `;

  // Add fade-in animation
  setTimeout(() => {
    outputDiv.querySelector('.result-card').classList.add('visible');
  }, 100);
}

// Function to get status icon
function getStatusIcon(status) {
  switch (status) {
    case 'high': return '<i class="fas fa-exclamation-triangle" style="color: #f44336;"></i>';
    case 'normal': return '<i class="fas fa-check-circle" style="color: #ff9800;"></i>';
    case 'excellent': return '<i class="fas fa-star" style="color: #0d47a1;"></i>';
    default: return '<i class="fas fa-info-circle"></i>';
  }
}

// Function to get status color
function getStatusColor(status) {
  switch (status) {
    case 'high': return '#f44336';
    case 'normal': return '#ff9800';
    case 'excellent': return '#2196f3';
    default: return '#2196f3';
  }
}

// Function to show loading state
function showLoading() {
  outputDiv.innerHTML = `
    <div class="loading">
      <i class="fas fa-spinner fa-spin"></i>
      <p>Analyzing your energy usage...</p>
    </div>
  `;
}

// Function to hide loading state
function hideLoading() {
  // Loading is replaced by results or error
}

// Function to show error messages
function showError(message) {
  outputDiv.innerHTML = `
    <div class="error-message">
      <i class="fas fa-exclamation-circle"></i>
      <p>${message}</p>
    </div>
  `;
}

// Function to clear results
function clearResults() {
  outputDiv.innerHTML = '';
}

// Input validation on blur
usageInput.addEventListener("blur", function() {
  const value = parseFloat(this.value.trim());
  if (this.value && (isNaN(value) || value <= 0)) {
    this.classList.add("error");
  } else {
    this.classList.remove("error");
  }
});

// Reset form on successful submission (optional)
energyForm.addEventListener("reset", function() {
  clearResults();
  usageInput.classList.remove("error");
});
