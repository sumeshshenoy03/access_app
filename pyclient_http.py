import urllib.request
import urllib.error
import json

def get_access_info(base_url):
    endpoint = f"{base_url}/get-accessinfo"
    try:
        with urllib.request.urlopen(endpoint) as response:
            if response.status == 200:
                data = response.read()
                access_info = json.loads(data)
                print("✅ Access Info Retrieved Successfully:")
                print(access_info["accessInfo"]["accessCode"])
                print(access_info["accessInfo"]["accessCode"]=="DCC@3456")
                print(f"⚠️ Server returned status code: {response.status}")
    except urllib.error.HTTPError as e:
        print(f"❌ HTTP Error: {e.code} - {e.reason}")
    except urllib.error.URLError as e:
        print(f"❌ URL Error: {e.reason}")
    except Exception as e:
        print(f"❌ Unexpected Error: {str(e)}")

# Example usage
if __name__ == "__main__":
    # Replace with your actual server URL
    base_url = "http://localhost:3000"
    get_access_info(base_url)
