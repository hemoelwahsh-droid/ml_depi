import pickle

with open("models/feature_encoders.pkl", "rb") as f:
    encoders = pickle.load(f)

for name, encoder in encoders.items():
    print(name)
    print(list(encoder.classes_))
    print("-" * 40)