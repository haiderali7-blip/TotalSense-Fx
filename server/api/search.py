import os
import requests
from dotenv import load_dotenv

load_dotenv()

SEARCH_API_KEY = os.getenv("SEARCH_API_KEY")
SEARCH_API_URL = os.getenv("SEARCH_API_URL")

def web_search(query, num_results=10):
    headers = {
       "Content-Type": "application/json",
       "Authorization": "Bearer {SEARCH_API_KEY}",
    }
    payload = {
       "query": query,
       "maxResults": num_results
    }
    response = requests.request("POST", SEARCH_API_URL, headers=headers, json=payload)
    data = response.json()
    results =[]
    for item in data.get("organic", []):
        results.append({
           "title": item.get("title"),
           "snippet": item.get("description"),
           "link": item.get("url")
        })
    return results
 

