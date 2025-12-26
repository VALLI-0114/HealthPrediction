import axios from "axios";

const API_BASE = "http://127.0.0.1:5000";

/* ===========================
   Types
=========================== */
export interface BlockchainRecord {
  hash: string;
  cluster: string;
  timestamp: string;
}

/* ===========================
   Save Record to Blockchain
=========================== */
export const storeBlockchainRecord = async (payload: {
  userId: number;
  cluster: string;
  riskScore: number;
}) => {
  const res = await axios.post(`${API_BASE}/blockchain/store`, payload);
  return res.data;
};

/* ===========================
   Get Blockchain Records
=========================== */
export const getBlockchainRecords = async (): Promise<BlockchainRecord[]> => {
  const res = await axios.get(`${API_BASE}/blockchain/records`);
  return res.data;
};
