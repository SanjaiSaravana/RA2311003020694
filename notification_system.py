import urllib.request
import urllib.error
import json
import heapq
from datetime import datetime

API_URL = "http://20.207.122.201/evaluation-service/notifications"

TYPE_WEIGHTS = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
}

class Notification:
    """Class to encapsulate notification data and priority calculation."""
    def __init__(self, id, type, message, timestamp_str):
        self.id = id
        self.type = type
        self.message = message
        self.timestamp_str = timestamp_str
        self.epoch = self._parse_timestamp()
        self.priority_score = self._calculate_priority()

    def _parse_timestamp(self):
        try:
            # Assumes ISO 8601 format string like '2023-10-01T12:00:00Z'
            ts = self.timestamp_str.replace('Z', '+00:00')
            dt = datetime.fromisoformat(ts)
            return int(dt.timestamp())
        except Exception:
            return 0 # Fallback for unparseable dates

    def _calculate_priority(self):
        weight = TYPE_WEIGHTS.get(self.type, 0)
        # Priority formula: (type_weight * 1000000000) + timestamp_in_epoch
        return (weight * 1000000000) + self.epoch

    # Less-than comparison for the Min Heap 
    # (prioritizes smaller scores to be popped first)
    def __lt__(self, other):
        return self.priority_score < other.priority_score

    def __str__(self):
        return f"{self.id} | {self.type} | {self.message} | {self.timestamp_str} | {self.priority_score}"

def fetch_notifications():
    """Fetches notifications from the API."""
    try:
        req = urllib.request.Request(API_URL, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            if response.status == 200:
                data = response.read().decode('utf-8')
                return json.loads(data)
    except urllib.error.HTTPError as e:
        print(f"API HTTP Error: {e.code} - {e.reason}")
    except urllib.error.URLError as e:
        print(f"API Connection Error: {e.reason}")
    except Exception as e:
        print(f"Unexpected Error: {e}")
    return []

def get_top_10_notifications(notifications_data):
    """
    Maintains the top 10 notifications using a Min Heap.
    """
    min_heap = []
    
    for item in notifications_data:
        try:
            # Map JSON keys carefully handling capitalization differences
            notif = Notification(
                id=str(item.get('id', item.get('ID'))),
                type=item.get('type', item.get('Type')),
                message=item.get('message', item.get('Message')),
                timestamp_str=item.get('timestamp', item.get('Timestamp'))
            )
            
            # Maintain min heap of size 10
            if len(min_heap) < 10:
                heapq.heappush(min_heap, notif)
            else:
                # If current item is larger than the smallest in the top 10, replace it
                if notif.priority_score > min_heap[0].priority_score:
                    heapq.heappushpop(min_heap, notif)
        except Exception as e:
            print(f"Skipping invalid notification data {item}: {e}")
            continue

    # Extract elements and sort them descending by priority
    top_notifications = []
    while min_heap:
        top_notifications.append(heapq.heappop(min_heap))
    
    # Reverse to display highest priority at the top
    top_notifications.reverse()
    return top_notifications

def print_notifications(notifications):
    """Prints the list of notifications in the requested format."""
    print(f"{'ID':<5} | {'Type':<10} | {'Message':<30} | {'Timestamp':<20} | Priority Score")
    print("-" * 90)
    for notif in notifications:
        print(f"{notif.id:<5} | {notif.type:<10} | {notif.message[:30]:<30} | {notif.timestamp_str[:20]:<20} | {notif.priority_score}")

def run_sample_test():
    """Provides a sample test run output as requested in the BONUS."""
    print("\n--- BONUS: SAMPLE TEST RUN ---")
    sample_data = [
        {"id": "1", "type": "Event", "message": "Tech Talk", "timestamp": "2023-10-01T10:00:00Z"},
        {"id": "2", "type": "Placement", "message": "Google Interview", "timestamp": "2023-10-01T09:00:00Z"},
        {"id": "3", "type": "Result", "message": "Math 101 Grades", "timestamp": "2023-10-01T11:00:00Z"},
        {"id": "4", "type": "Event", "message": "Hackathon", "timestamp": "2023-10-02T10:00:00Z"},
        {"id": "5", "type": "Placement", "message": "Amazon OA", "timestamp": "2023-10-02T09:00:00Z"},
        {"id": "6", "type": "Result", "message": "Physics Final", "timestamp": "2023-09-30T10:00:00Z"},
        {"id": "7", "type": "Placement", "message": "Microsoft Offer", "timestamp": "2023-10-03T10:00:00Z"},
        {"id": "8", "type": "Event", "message": "Alumni Meet", "timestamp": "2023-10-03T11:00:00Z"},
        {"id": "9", "type": "Result", "message": "CS101 Assignment", "timestamp": "2023-10-04T10:00:00Z"},
        {"id": "10", "type": "Placement", "message": "Meta Interview", "timestamp": "2023-10-04T09:00:00Z"},
        {"id": "11", "type": "Event", "message": "Robotics Club", "timestamp": "2023-10-05T10:00:00Z"},
        {"id": "12", "type": "Result", "message": "Chemistry Quiz", "timestamp": "2023-10-05T11:00:00Z"},
    ]
    top_10 = get_top_10_notifications(sample_data)
    print_notifications(top_10)
    print("------------------------------\n")

def main():
    # Attempt to fetch and process real data from the API
    print("Fetching notifications from API...")
    raw_data = fetch_notifications()
    
    if raw_data:
        top_10 = get_top_10_notifications(raw_data)
        print("\nTop 10 Notifications:")
        print_notifications(top_10)
    else:
        print("Failed to fetch data or no data available from API.")
        
    # Execute sample test run to fulfill BONUS requirement
    run_sample_test()

if __name__ == "__main__":
    main()
