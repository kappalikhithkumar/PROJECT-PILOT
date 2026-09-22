import os
import time
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

print("Sending request...")

start = time.time()

interaction = client.interactions.create(
    model="gemini-3.5-flash-lite",
    input="explain about time"
)

print("Response received.")
print(interaction.output_text)

end = time.time()

print(f"Time taken: {end - start:.2f} seconds")