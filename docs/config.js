export const config = {
  "id": "shadow",
  "name": "Shadow Testing OS",
  "accent": "#b6a1ff",
  "description": "A safe simulation workspace for planning resilience experiments and recording outcomes.",
  "listTitle": "Experiment log",
  "action": "Add experiment",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Scenario"
    },
    {
      "key": "fault",
      "label": "Simulated fault",
      "options": [
        "Latency",
        "Memory pressure",
        "CPU load",
        "Database error"
      ]
    },
    {
      "key": "duration",
      "label": "Duration (seconds)",
      "type": "number"
    },
    {
      "key": "status",
      "label": "Outcome",
      "options": [
        "Planned",
        "Passed",
        "Failed"
      ]
    }
  ],
  "seed": [
    {
      "name": "Slow API response",
      "fault": "Latency",
      "duration": 30,
      "status": "Passed"
    },
    {
      "name": "Cache pressure",
      "fault": "Memory pressure",
      "duration": 15,
      "status": "Planned"
    }
  ],
  "metrics": [
    {
      "label": "Experiments"
    },
    {
      "label": "Passed",
      "match": [
        "status",
        "Passed"
      ]
    },
    {
      "label": "Failed",
      "match": [
        "status",
        "Failed"
      ]
    }
  ],
  "disclaimer": "Simulation only; no systems are modified"
};
