# Notification System Design

## 1. Approach Explanation
The system is designed to efficiently process and filter notifications fetched from an external API, returning only the top 10 most critical alerts based on predefined criteria. 
Each notification is transformed into an object that computes its own standardized epoch timestamp and priority score. We process the API response stream (or list) element by element, ensuring that we only store a small subset in memory at any given time.

## 2. Priority Formula
Priority is determined using two factors: Notification Type and Recency (Timestamp).
- **Type Weights**: Placement (3), Result (2), Event (1)
- **Recency**: Timestamp converted to seconds since the Unix epoch.

**Formula**:
```text
priority_score = (type_weight * 1000000000) + timestamp_in_epoch
```
By multiplying the weight by `1,000,000,000`, we ensure that the type takes absolute precedence over the timestamp (since current epoch times are around 1.7 billion seconds). Within the same type, a larger epoch time (more recent) naturally yields a higher total score, effectively breaking the tie based on recency.

## 3. Data Structures Used
- **Min Heap (Priority Queue)**: We use a Min Heap of size `K=10` to keep track of the top notifications. In Python, this is elegantly implemented using the built-in `heapq` module. A Min Heap allows us to constantly maintain access to the "lowest priority" item among our current top 10.
- **Classes/Objects**: A `Notification` class encapsulates the data fields, the time-parsing logic, and the priority score calculation. It overrides the `<` operator (`__lt__`) to facilitate seamless Min Heap operations based on the `priority_score`.

## 4. Time Complexity
- **Time Complexity**: `O(N log K)`, where `N` is the total number of notifications fetched from the API, and `K` is the size of the top elements we want to retain (K=10).
  - Pushing an element to the heap takes `O(log K)` time.
  - Doing this for `N` elements results in `O(N log K)`. Since K is a constant 10, this is effectively **`O(N)` linear time**.
- **Space/Memory Complexity**: `O(K)`. We only maintain exactly 10 elements in memory (inside the heap) at any given time while processing, regardless of how large the API payload `N` becomes. 

## 5. Streaming Updates & Optimization
To efficiently maintain the top 10 list when new notifications continuously arrive (streaming):
- As each new notification arrives, we dynamically compute its `priority_score`.
- If the Min Heap currently contains fewer than 10 elements, we simply insert (`heappush`) the new notification into the heap.
- If the heap already has 10 elements, we compare the incoming notification's score to the root of the Min Heap (which always holds the *lowest priority* out of the current top 10).
- If the new notification's score is **greater** than the minimum score in the heap, we perform a `heappushpop` operation (removes the minimum and inserts the new notification) in a single, optimized `O(log K)` step.
- If the new score is lower or equal, the incoming notification is discarded immediately in `O(1)` time.
- This streaming approach ensures memory footprint remains strictly bounded to exactly 10 items, making it highly scalable and optimized for real-time high-throughput systems.

## 6. Frontend React Architecture
The frontend is built using React (Vite) and Material UI (MUI). It introduces robust client-side mechanisms to handle the notification stream dynamically.

### Client-Side Min Heap
While sorting `N` elements takes `O(N log N)`, implementing a Min Heap in JavaScript allows the frontend to compute the top N elements dynamically on-the-fly in `O(N log K)` time. This is particularly crucial because React might trigger multiple re-renders when data or filters change; thus, maintaining high performance and unblocking the main thread is paramount. When the user changes the dropdown (N=10, 15, 20), the heap rapidly recomputes the optimal top elements without sluggish UI interactions.

### Read/Unread Status Management
- **localStorage Tracking**: Since there is no backend tracking read receipts, the frontend leverages the browser's `localStorage` to securely store an array of Notification IDs that the user has explicitly clicked on.
- **Immediate Visual Feedback**: When a user clicks an unread notification card, its ID is instantly added to a React `Set` in the state and synced back to `localStorage`. The Material UI components conditionally render styling (removing bold typography, updating background colors, and shifting left border indicators) based on whether the notification's ID exists in the read `Set`.
- **Persistence**: Because this state relies on `localStorage`, the user's read/unread interactions effortlessly survive browser refreshes or accidental tab closures.
