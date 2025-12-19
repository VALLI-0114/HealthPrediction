import os
import pandas as pd
import hdbscan
import joblib

# 🔹 Resolve backend root safely
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))

# 🔹 Correct dataset path
DATA_PATH = os.path.join(BASE_DIR, "data", "raw", "anemia_dataset.csv")

print("Reading data from:", DATA_PATH)

# 🔹 Load dataset
data = pd.read_csv(DATA_PATH)

# 🔹 Use only numeric columns
X = data.select_dtypes(include=["number"])

# 🔹 Run HDBSCAN
clusterer = hdbscan.HDBSCAN(min_cluster_size=2)
labels = clusterer.fit_predict(X)

# 🔹 Save model
MODEL_PATH = os.path.join(BASE_DIR, "models", "anemia_cluster.pkl")
joblib.dump(clusterer, MODEL_PATH)

print("✅ Anemia HDBSCAN completed")
print("Clusters found:", set(labels))
