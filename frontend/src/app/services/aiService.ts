import axios from "axios";

const API_BASE = "http://127.0.0.1:5000";

/* ===========================
   Types
=========================== */
export interface HealthInput {
  age: number;
  bmi: number;
  hemoglobin: number;
  irregular_cycles: boolean;
  pcod_symptoms: number;
}

export interface ClusterResult {
  cluster: "ANEMIA" | "PCOD" | "ANEMIA_PCOD" | "NORMAL";
  confidence: number;
  explanation: string[];
}

/* ===========================
   Predict Cluster
=========================== */
export const predictCluster = async (
  data: HealthInput
): Promise<ClusterResult> => {
  const res = await axios.post(`${API_BASE}/ml/predict`, data);
  return res.data;
};

/* ===========================
   Fetch Population Clusters
=========================== */
export const fetchPopulationClusters = async () => {
  const res = await axios.get(`${API_BASE}/ml/analytics`);
  return res.data;
};
