/* ===========================
   Notification Types
=========================== */
export type NotificationType = "info" | "warning" | "danger";

/* ===========================
   Generate Notifications
=========================== */
export const generateHealthNotifications = (
  cluster: string,
  confidence: number
) => {
  const notifications = [];

  if (cluster === "ANEMIA") {
    notifications.push({
      type: "warning",
      message: "Possible Anaemia detected. Increase iron intake.",
    });
  }

  if (cluster === "PCOD") {
    notifications.push({
      type: "warning",
      message: "PCOD symptoms detected. Lifestyle changes recommended.",
    });
  }

  if (cluster === "ANEMIA_PCOD") {
    notifications.push({
      type: "danger",
      message:
        "High risk of Anaemia & PCOD. Consult a doctor immediately.",
    });
  }

  if (confidence < 0.6) {
    notifications.push({
      type: "info",
      message: "Prediction confidence is moderate. Further screening advised.",
    });
  }

  return notifications;
};
