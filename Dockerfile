# Use the image you already have in your docker-compose
FROM voicevox/voicevox_engine:cpu-ubuntu20.04-latest

# Hugging Face Spaces requires the app to run on port 7860
EXPOSE 7860

# Command to run the engine on the specific port Hugging Face expects
CMD ["python3", "./run.py", "--host", "0.0.0.0", "--port", "7860"]