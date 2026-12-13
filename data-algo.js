// Dữ liệu Phần 2 (Thuật toán) & Phần 3 (Thuật toán nâng cao)
// Nạp trực tiếp qua <script src="data-algo.js"> (tương thích file://)

window.DATA_ALGO = {
  overview: {
    title: "Đối chiếu giới hạn N và độ phức tạp chấp nhận được",
    columns: ["Giới hạn N", "Độ phức tạp chấp nhận", "Nhóm kỹ thuật tiêu biểu"],
    rows: [
      ["N <= 20", "O(2^N), O(N!)", "Quay lui, vét cạn trạng thái (bitmask)"],
      ["N <= 10^3", "O(N^2)", "Hai vòng lặp lồng nhau, quy hoạch động 2 chiều"],
      ["N <= 10^5", "O(N log N), O(N)", "Sắp xếp, tìm kiếm nhị phân, hai con trỏ, std::map / std::set"],
      ["N <= 10^7", "O(N), O(N + M)", "Đếm phân phối bằng mảng, sàng nguyên tố, duyệt tuyến tính"],
      ["N <= 10^18", "O(log N), O(1)", "Toán học, lũy thừa nhị phân, tìm kiếm nhị phân theo kết quả"]
    ]
  },

  groups: [
    { id: "sort-search", label: "Sắp xếp & Tìm kiếm" },
    { id: "array-tech", label: "Kỹ thuật trên dãy" },
    { id: "number-theory", label: "Số học" },
    { id: "search-greedy", label: "Đệ quy, Duyệt & Tham lam" },
    { id: "dp", label: "Quy hoạch động" }
  ],

  items: [
    // =========================================================================
    // NHÓM 1: SẮP XẾP & TÌM KIẾM (sort-search)
    // =========================================================================
    {
      id: "dem-phan-phoi",
      group: "sort-search",
      title: "Đếm phân phối",
      titleEn: "Distribution Counting",
      complexity: "O(N + M) hoặc O(N log N)",
      bounds: "M <= 10^7 (mảng) | M lớn, N nhỏ (map)",
      idea: [
        "Phân nhóm phần tử tập `A` theo tiêu chí `X` quy được về số nguyên (giá trị, độ dài, số dư...).",
        "Số lượng phần tử `|A|` quyết định kiểu mảng đếm (`int`/`long long`), còn miền `X` quyết định cấu trúc dữ liệu."
      ],
      conditions: [
        "Tiêu chí `X` phải đếm được; dùng mảng 1 chiều khi độ rộng miền `M <= 10^7`.",
        "**Ví dụ:** Dãy `A` gồm `n` số trong `0..10` → đếm tần suất giá trị `i` vào `dc[i]` trên `dc[0..10]`."
      ],
      techniques: [
        {
          label: "Độ rộng miền rg",
          detail: "Với `a <= X <= b`, cần `rg + 1` ô nhớ (`rg = b - a`) để biểu diễn đủ mọi giá trị nguyên."
        },
        {
          label: "Mảng 1 chiều + Offset",
          detail: "Khi `rg <= 10^7`, dịch `a -> 0` qua `idx = x - a` để tránh chỉ số âm với thời gian `O(N + M)`."
        },
        {
          label: "std::map (M lớn, N nhỏ)",
          detail: "Khi `M > 10^7` và `N <= 10^5`, đếm bằng `std::map` linh hoạt mọi kiểu dữ liệu trong `O(N log N)`."
        }
      ],
      applications: [
        "**Tần suất:** Đếm số lần xuất hiện, tìm phần tử nhiều nhất hoặc giá trị chưa xuất hiện.",
        "**Sắp xếp:** Sắp xếp theo giá trị (`i -> dc[i]`) hoặc gom nhóm theo độ dài xâu.",
        "**Hỗ trợ thuật toán khác:** Đếm đồng dư `prefix % k` cho bài toán đoạn con chia hết cho `k`."
      ],
      pitfalls: [
        {
          wrong: "`int dc[10000005];` (trong hàm)",
          right: "`int dc[MAXV];` (toàn cục)",
          note: "Mảng `10^7` khai báo cục bộ dễ tràn Stack và không tự gán `0`."
        },
        {
          wrong: "`dc[a[i]]++;` (có số âm)",
          right: "`dc[a[i] - min_v]++;`",
          note: "Quên dịch `offset` khi có số âm gây truy cập chỉ số âm."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Đếm phân phối với dãy a = [-2, 1, -2, 0] (min_v = -2, offset = 2, idx = x + 2)",
        steps: [
          {
            title: "Bước 1: Tính offset và khởi tạo mảng đếm dc[0..3]",
            note: "Miền `[-2..1]` có `rg = 3`, `offset = 2`; ánh xạ `idx = x + 2` và gán `dc[0..3] = 0`.",
            blocks: [
              {
                type: "array",
                label: "Dãy đầu vào a[0..3]",
                cells: ["-2", "1", "-2", "0"],
                indices: ["0", "1", "2", "3"],
                style: "cells"
              },
              {
                type: "arrow",
                text: "min_v = -2, offset = 2  ⇒  idx = x + 2"
              },
              {
                type: "array",
                label: "Mảng đếm dc[idx] (giá trị x)",
                cells: ["0", "0", "0", "0"],
                indices: ["0 (-2)", "1 (-1)", "2 (0)", "3 (1)"],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Đếm a[0] = -2 và a[1] = 1",
            note: "`-2` ánh xạ về `idx = 0` (`dc[0] = 1`), `1` ánh xạ về `idx = 3` (`dc[3] = 1`).",
            blocks: [
              {
                type: "array",
                label: "Dãy đầu vào a[0..3]",
                cells: ["-2", "1", "-2", "0"],
                indices: ["0", "1", "2", "3"],
                active: [0, 1],
                pointers: [{ idx: 1, text: "i = 1" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "dc[-2 + 2]++, dc[1 + 2]++"
              },
              {
                type: "array",
                label: "Mảng đếm dc[idx]",
                cells: ["1", "0", "0", "1"],
                indices: ["0 (-2)", "1 (-1)", "2 (0)", "3 (1)"],
                active: [0, 3],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Đếm nốt a[2] = -2 và a[3] = 0",
            note: "`-2` lặp lại làm `dc[0] = 2`, `0` ánh xạ về `idx = 2` (`dc[2] = 1`); `-1` không xuất hiện (`dc[1] = 0`).",
            blocks: [
              {
                type: "array",
                label: "Dãy đầu vào a[0..3]",
                cells: ["-2", "1", "-2", "0"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1],
                active: [2, 3],
                pointers: [{ idx: 3, text: "i = 3" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "dc[0] = 2, dc[2] = 1"
              },
              {
                type: "array",
                label: "Mảng đếm hoàn tất dc[0..3]",
                cells: ["2", "0", "1", "1"],
                indices: ["0 (-2)", "1 (-1)", "2 (0)", "3 (1)"],
                active: [0, 2],
                done: [3],
                muted: [1],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 4: Thu dãy tăng dần từ mảng đếm dc[]",
            note: "Duyệt `idx = 0..3`, in `dc[idx]` lần giá trị `idx - 2` (bỏ qua `dc[1] = 0`).",
            blocks: [
              {
                type: "array",
                label: "Mảng đếm dc[0..3]",
                cells: ["2", "0", "1", "1"],
                indices: ["0 (-2)", "1 (-1)", "2 (0)", "3 (1)"],
                done: [0, 2, 3],
                muted: [1],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Lặp dc[idx] lần giá trị (idx - 2)"
              },
              {
                type: "array",
                label: "Dãy đã sắp xếp",
                cells: ["-2", "-2", "0", "1"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1, 2, 3],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<map>",
        snippet: [
          "const int MAXV = 10000005;",
          "int dc[MAXV]; // Khai báo toàn cục tránh tràn Stack",
          "",
          "// Nhánh 1: Mảng 1 chiều + offset (khi rg <= 10^7)",
          "void dem_mang(const int a[], int n, int min_v, int max_v) {",
          "    int rg = max_v - min_v;",
          "    for (int i = 0; i <= rg; ++i) dc[i] = 0;",
          "    for (int i = 0; i < n; ++i) dc[a[i] - min_v]++;",
          "}",
          "",
          "// Nhánh 2: std::map (khi miền lớn, n nhỏ)",
          "std::map<long long, int> dem_map(const long long a[], int n) {",
          "    std::map<long long, int> cnt;",
          "    for (int i = 0; i < n; ++i) cnt[a[i]]++;",
          "    return cnt;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "sap-xep",
      group: "sort-search",
      title: "Sắp xếp & Chia để trị",
      titleEn: "Sorting & Merge Sort",
      complexity: "O(N log N)",
      bounds: "N <= 10^6 (std::sort) | N <= 2*10^5 (Merge Sort)",
      idea: [
        "Sắp xếp đưa dữ liệu về thứ tự tăng/giảm để áp dụng tìm kiếm nhị phân, tham lam và hai con trỏ.",
        "Merge Sort chia đôi dãy đệ quy rồi trộn hai nửa đã sắp trong `O(N)`, đảm bảo ổn định.",
        "Khi trộn, mỗi lần chọn phần tử nửa phải nhỏ hơn nửa trái sẽ đếm ngay `mid - i + 1` cặp nghịch thế."
      ],
      conditions: [
        "Hàm so sánh `cmp(x, y)` phải thỏa thứ tự yếu nghiêm ngặt (`cmp(x, x) == false`, tính bắc cầu).",
        "**Ví dụ:** Với `a = [2, 5, 1, 4]`, trộn `[2, 5]` và `[1, 4]` thu `[1, 2, 4, 5]` với `3` nghịch thế."
      ],
      techniques: [
        {
          label: "std::sort + Comparator",
          detail: "Gọi `std::sort(a, a + n, cmp)` nhanh tại chỗ trong `O(N log N)`, nhưng không giữ thứ tự phần tử bằng nhau."
        },
        {
          label: "Merge Sort ổn định",
          detail: "Ưu tiên lấy nửa trái khi `a[i] <= a[j]` giúp giữ nguyên thứ tự gốc và luôn đạt `O(N log N)`."
        },
        {
          label: "Đếm cặp nghịch thế",
          detail: "Khi `a[j] < a[i]`, mọi phần tử còn lại ở nửa trái `[i..mid]` đều tạo nghịch thế với `a[j]`."
        }
      ],
      applications: [
        "Tiền xử lý cho tìm kiếm nhị phân, lọc trùng, nén tọa độ và tham lam.",
        "Đếm số cặp nghịch thế (số phép hoán đổi kề tối thiểu để sắp xếp dãy).",
        "Sắp xếp đối tượng theo nhiều tiêu chí (VD: tăng theo khóa chính, giảm theo khóa phụ)."
      ],
      pitfalls: [
        {
          wrong: "`bool cmp(int x, int y) { return x <= y; }`",
          right: "`bool cmp(int x, int y) { return x < y; }`",
          note: "`cmp(x, x) == true` vi phạm thứ tự yếu, dễ gây lỗi truy cập."
        },
        {
          wrong: "`int inv = 0;`",
          right: "`long long inv = 0;`",
          note: "Số nghịch thế tối đa `N(N-1)/2 ~ 5*10^9`, dễ tràn `int`."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Trộn hai nửa đã sắp L = [2, 5] và R = [1, 4] kết hợp đếm nghịch thế",
        steps: [
          {
            title: "Bước 1: Hai nửa đã sắp xếp, chuẩn bị trộn (inv = 0)",
            note: "Đặt con trỏ `i = 0` ở nửa trái `L` và `j = 0` ở nửa phải `R`.",
            blocks: [
              {
                type: "array",
                label: "Nửa trái L và nửa phải R",
                cells: ["2", "5", "1", "4"],
                indices: ["L[0]", "L[1]", "R[0]", "R[1]"],
                active: [0, 2],
                pointers: [{ idx: 0, text: "i" }, { idx: 2, text: "j" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "So sánh L[0] = 2 với R[0] = 1  ⇒  inv = 0"
              },
              {
                type: "array",
                label: "Mảng trộn tmp[]",
                cells: ["_", "_", "_", "_"],
                indices: ["0", "1", "2", "3"],
                muted: [0, 1, 2, 3],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Lấy 1 (cộng 2 nghịch thế), tiếp tục lấy 2",
            note: "Vì `1 < 2`, lấy `1` và cộng `2` cặp `(2,1), (5,1)`; sau đó `2 <= 4` nên lấy `2` (`+0`).",
            blocks: [
              {
                type: "array",
                label: "Nửa trái L và nửa phải R",
                cells: ["2", "5", "1", "4"],
                indices: ["L[0]", "L[1]", "R[0]", "R[1]"],
                done: [0, 2],
                active: [1, 3],
                pointers: [{ idx: 1, text: "i" }, { idx: 3, text: "j" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Lấy 1 (+2 nghịch thế), lấy 2 (+0)  ⇒  inv = 2"
              },
              {
                type: "array",
                label: "Mảng trộn tmp[]",
                cells: ["1", "2", "_", "_"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1],
                muted: [2, 3],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Lấy 4 (cộng 1 nghịch thế), chép nốt 5 → inv = 3",
            note: "Vì `4 < 5`, lấy `4` và cộng `1` cặp `(5,4)`; chép phần tử cuối `5` hoàn tất đoạn trộn.",
            blocks: [
              {
                type: "array",
                label: "Nửa trái L và nửa phải R",
                cells: ["2", "5", "1", "4"],
                indices: ["L[0]", "L[1]", "R[0]", "R[1]"],
                done: [0, 1, 2, 3],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Lấy 4 (+1 nghịch thế), chép 5  ⇒  Tổng inv = 3"
              },
              {
                type: "array",
                label: "Kết quả sau khi trộn",
                cells: ["1", "2", "4", "5"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1, 2, 3],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>",
        snippet: [
          "// Merge Sort ổn định kết hợp đếm số cặp nghịch thế trên [l..r]",
          "long long merge_sort(std::vector<int>& a, int l, int r, std::vector<int>& tmp) {",
          "    if (l >= r) return 0;",
          "    int mid = l + (r - l) / 2;",
          "    long long inv = merge_sort(a, l, mid, tmp) + merge_sort(a, mid + 1, r, tmp);",
          "    int i = l, j = mid + 1, k = l;",
          "    while (i <= mid && j <= r) {",
          "        if (a[i] <= a[j]) tmp[k++] = a[i++];",
          "        else {",
          "            tmp[k++] = a[j++];",
          "            inv += (mid - i + 1); // Mọi phần tử [i..mid] đều > a[j]",
          "        }",
          "    }",
          "    while (i <= mid) tmp[k++] = a[i++];",
          "    while (j <= r) tmp[k++] = a[j++];",
          "    for (int p = l; p <= r; ++p) a[p] = tmp[p];",
          "    return inv;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "tim-kiem-nhi-phan",
      group: "sort-search",
      title: "Tìm kiếm nhị phân",
      titleEn: "Binary Search",
      complexity: "O(log N) hoặc O(T * log V)",
      bounds: "N <= 10^6 | Miền đáp số V <= 10^18",
      idea: [
        "Loại bỏ một nửa không gian tìm kiếm sau mỗi bước so sánh nhờ tính đơn điệu.",
        "Khi hàm `check(mid)` phân tách thành hai nửa `false..false` và `true..true`, ta tìm được giá trị biên tối ưu."
      ],
      conditions: [
        "Dãy đã sắp xếp đơn điệu, hoặc bài toán tối ưu có hàm kiểm tra `check(mid)` đơn điệu.",
        "**Ví dụ:** Tìm `x = 11` trên `[2, 4, 7, 9, 11, 15, 18]` → thu hẹp `[l..r]` chỉ qua 3 lần so sánh."
      ],
      techniques: [
        {
          label: "lower_bound & upper_bound",
          detail: "`std::lower_bound` tìm vị trí đầu tiên `>= x`, còn `std::upper_bound` tìm vị trí đầu tiên `> x`."
        },
        {
          label: "Chặt nhị phân theo đáp số",
          detail: "Chặt `mid` trên miền kết quả `[lo..hi]` và kiểm chứng tính khả thi bằng hàm `check(mid)` trong `O(T)`."
        },
        {
          label: "Tính mid tránh tràn số",
          detail: "Luôn viết `mid = l + (r - l) / 2` thay vì `(l + r) / 2` khi biên đạt tới `10^9..10^18`."
        }
      ],
      applications: [
        "Đếm số phần tử trong đoạn `[L, R]` bằng hiệu `upper_bound(R) - lower_bound(L)`.",
        "Giải bài toán tối ưu dạng \"nhỏ nhất của lớn nhất\" hoặc \"lớn nhất của nhỏ nhất\".",
        "Tìm nghiệm phương trình đơn điệu trên số thực bằng vòng lặp cố định ~80 bước."
      ],
      pitfalls: [
        {
          wrong: "`int mid = (l + r) / 2;`",
          right: "`int mid = l + (r - l) / 2;`",
          note: "Tổng `l + r` có thể tràn kiểu nguyên trước khi chia đôi."
        },
        {
          wrong: "`l = mid;` khi `mid = l + (r - l) / 2`",
          right: "`l = mid + 1;` (lưu `ans = mid`)",
          note: "Không thu hẹp biên gây lặp vô hạn khi `r = l + 1`."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Tìm x = 11 trên dãy tăng dần [2, 4, 7, 9, 11, 15, 18]",
        steps: [
          {
            title: "Bước 1: Khởi tạo [0..6], xét mid = 3",
            note: "`a[3] = 9 < 11` → loại bỏ nửa trái `[0..3]`, cập nhật `l = mid + 1 = 4`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..6]",
                cells: ["2", "4", "7", "9", "11", "15", "18"],
                indices: ["0", "1", "2", "3", "4", "5", "6"],
                active: [3],
                pointers: [{ idx: 0, text: "l" }, { idx: 3, text: "mid" }, { idx: 6, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "a[3] = 9 < 11  ⇒  dịch l = 4"
              }
            ]
          },
          {
            title: "Bước 2: Thu hẹp còn [4..6], xét mid = 5",
            note: "`a[5] = 15 > 11` → loại bỏ nửa phải `[5..6]`, cập nhật `r = mid - 1 = 4`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..6]",
                cells: ["2", "4", "7", "9", "11", "15", "18"],
                indices: ["0", "1", "2", "3", "4", "5", "6"],
                muted: [0, 1, 2, 3],
                active: [5],
                pointers: [{ idx: 4, text: "l" }, { idx: 5, text: "mid" }, { idx: 6, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "a[5] = 15 > 11  ⇒  dịch r = 4"
              }
            ]
          },
          {
            title: "Bước 3: Thu hẹp còn [4..4], xét mid = 4",
            note: "`a[4] = 11 == 11` → tìm thấy mục tiêu ngay tại chỉ số `4`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..6]",
                cells: ["2", "4", "7", "9", "11", "15", "18"],
                indices: ["0", "1", "2", "3", "4", "5", "6"],
                muted: [0, 1, 2, 3, 5, 6],
                active: [4],
                pointers: [{ idx: 4, text: "l" }, { idx: 4, text: "mid" }, { idx: 4, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "a[4] = 11 == x  ⇒  khớp mục tiêu!"
              }
            ]
          },
          {
            title: "Bước 4: Kết thúc và trả về chỉ số 4",
            note: "Hoàn tất sau 3 lần kiểm tra (`O(log N)`), không cần duyệt toàn bộ dãy.",
            blocks: [
              {
                type: "array",
                label: "Kết quả tìm kiếm",
                cells: ["2", "4", "7", "9", "11", "15", "18"],
                indices: ["0", "1", "2", "3", "4", "5", "6"],
                muted: [0, 1, 2, 3, 5, 6],
                done: [4],
                pointers: [{ idx: 4, text: "ans = 4" }],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Chặt nhị phân tìm giá trị nhỏ nhất trong [lo..hi] thỏa check(mid)",
          "template <typename fn_t>",
          "long long chat_nhi_phan(long long lo, long long hi, fn_t check) {",
          "    long long ans = hi + 1;",
          "    while (lo <= hi) {",
          "        long long mid = lo + (hi - lo) / 2; // Tránh tràn số",
          "        if (check(mid)) { ans = mid; hi = mid - 1; }",
          "        else lo = mid + 1;",
          "    }",
          "    return ans;",
          "}",
          "",
          "// Đếm số phần tử thuộc đoạn [l..r] trên dãy đã sắp xếp tăng",
          "int dem_doan(const std::vector<int>& a, int l, int r) {",
          "    return static_cast<int>(std::upper_bound(a.begin(), a.end(), r)",
          "                          - std::lower_bound(a.begin(), a.end(), l));",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // NHÓM 2: KỸ THUẬT MẢNG & HAI CON TRỎ (array-tech)
    // =========================================================================
    {
      id: "cong-don-mang-hieu",
      group: "array-tech",
      title: "Tổng tiền tố & Mảng hiệu",
      titleEn: "Prefix Sum & Difference Array",
      complexity: "Dựng O(N) | Truy vấn/Cập nhật O(1)",
      bounds: "N, Q <= 10^6 (1D) | N, M <= 10^3 (2D)",
      idea: [
        "Mảng tổng tiền tố lưu tổng tích lũy từ đầu dãy để tính tổng mọi đoạn `[l..r]` trong `O(1)`.",
        "Mảng hiệu lưu độ chênh phần tử kề nhau, biến cập nhật cả đoạn thành hai phép cộng ở đầu mút.",
        "Cộng dồn mảng hiệu ở cuối khôi phục toàn bộ giá trị dãy sau `Q` lần cập nhật."
      ],
      conditions: [
        "Tổng tiền tố dùng cho mảng tĩnh; mảng hiệu dùng khi toàn bộ cập nhật xảy ra trước lúc truy vấn.",
        "**Ví dụ:** Với `a = [3, 1, 4, 2]` (1-indexed), `pref = [0, 3, 4, 8, 10]` → tổng `[2..4]` là `pref[4] - pref[1] = 7`."
      ],
      techniques: [
        {
          label: "Tổng đoạn 1D",
          detail: "Tính `pref[i] = pref[i - 1] + a[i]`; tổng đoạn `[l..r]` bằng `pref[r] - pref[l - 1]`."
        },
        {
          label: "Tổng bảng con 2D",
          detail: "Dùng bao hàm - loại trừ `p[x2][y2] - p[x1-1][y2] - p[x2][y1-1] + p[x1-1][y1-1]`."
        },
        {
          label: "Cập nhật đoạn bằng mảng hiệu",
          detail: "Cộng `v` lên `[l..r]` bằng `diff[l] += v; diff[r + 1] -= v;`, rồi cộng dồn ở cuối."
        }
      ],
      applications: [
        "Trả lời nhanh `Q` truy vấn tổng đoạn 1D hoặc tổng hình chữ nhật con 2D.",
        "Cộng hằng số đồng loạt lên nhiều đoạn chồng lấn (đếm số đoạn phủ từng vị trí).",
        "Kết hợp đếm phân phối / `std::map` đếm đoạn con có tổng bằng `K` hoặc chia hết cho `K`."
      ],
      pitfalls: [
        {
          wrong: "`int pref[MAXN];`",
          right: "`long long pref[MAXN];`",
          note: "Tổng tích lũy `N` phần tử `10^9` vượt xa giới hạn `int`."
        },
        {
          wrong: "`diff[r + 1] -= v;` trên mảng cỡ `n`",
          right: "Cấp phát `diff` cỡ `n + 2`",
          note: "Khi `r = n`, truy cập `diff[n + 1]` gây tràn biên mảng."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Tính tổng đoạn [2..4] trong O(1) từ mảng tổng tiền tố pref[] (1-indexed)",
        blocks: [
          {
            type: "array",
            label: "Mảng gốc a[1..4] (đoạn cần tính tổng [2..4])",
            cells: ["3", "1", "4", "2"],
            indices: ["1", "2", "3", "4"],
            active: [1, 2, 3],
            style: "cells"
          },
          {
            type: "arrow",
            text: "pref[i] = pref[i - 1] + a[i]  ⇒  sum(2..4) = pref[4] - pref[1] = 10 - 3 = 7"
          },
          {
            type: "array",
            label: "Mảng tổng tiền tố pref[0..4]",
            cells: ["0", "3", "4", "8", "10"],
            indices: ["0", "1", "2", "3", "4"],
            active: [1, 4],
            done: [2, 3],
            pointers: [{ idx: 1, text: "l - 1" }, { idx: 4, text: "r" }],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<vector>",
        snippet: [
          "// Dựng mảng tổng tiền tố 1-indexed (tổng [l..r] = pref[r] - pref[l - 1])",
          "std::vector<long long> dung_pref(const std::vector<int>& a) {",
          "    int n = static_cast<int>(a.size());",
          "    std::vector<long long> pref(n + 1, 0);",
          "    for (int i = 1; i <= n; ++i) pref[i] = pref[i - 1] + a[i - 1];",
          "    return pref;",
          "}",
          "",
          "// Cập nhật cộng v lên đoạn 1-indexed [l..r] trên mảng hiệu cỡ n + 2",
          "void cong_doan(std::vector<long long>& diff, int l, int r, long long v) {",
          "    diff[l] += v;",
          "    diff[r + 1] -= v;",
          "}",
          "// Cuối cùng cộng dồn: for (int i = 1; i <= n; ++i) diff[i] += diff[i - 1];"
        ].join("\n")
      }
    },

    {
      id: "hai-con-tro",
      group: "array-tech",
      title: "Hai con trỏ & Cửa sổ trượt",
      titleEn: "Two Pointers & Sliding Window",
      complexity: "O(N) (hoặc O(N log N) nếu cần sắp xếp)",
      bounds: "N <= 10^6",
      idea: [
        "Dùng hai chỉ số `l, r` di chuyển đơn điệu không quay lùi để giảm độ phức tạp từ `O(N^2)` xuống `O(N)`.",
        "Cửa sổ trượt mở rộng đầu `r` và thu hẹp đầu `l` ngay khi đoạn `[l..r]` vi phạm ràng buộc."
      ],
      conditions: [
        "Tính chất của đoạn phải đơn điệu khi mở rộng hoặc thu hẹp (VD: dãy không âm thì tổng tăng theo độ dài).",
        "**Ví dụ:** Dãy `[2, 3, 1, 4, 2]`, tìm đoạn dài nhất tổng `<= 7` → kết quả độ dài `3` (`[2, 3, 1]`)."
      ],
      techniques: [
        {
          label: "Cùng chiều (Cửa sổ trượt)",
          detail: "Tăng `r` từ `0..n-1`, đẩy `l` sang phải chừng nào `[l..r]` vi phạm rồi cập nhật đáp án."
        },
        {
          label: "Ngược chiều (2 đầu dãy đã sắp)",
          detail: "Đặt `l = 0, r = n - 1`; tăng `l` khi `a[l] + a[r] < s` và giảm `r` khi `> s`."
        },
        {
          label: "Trộn hai dãy đã sắp",
          detail: "Duyệt song song `i, j`, mỗi bước chọn phần tử nhỏ hơn và tăng chỉ số tương ứng trong `O(N + M)`."
        }
      ],
      applications: [
        "Tìm đoạn con dài nhất/ngắn nhất có tổng `<= S`, `>= S` hoặc số giá trị phân biệt `<= K`.",
        "Đếm số cặp phần tử có tổng bằng `S` hoặc hiệu `<= D` trên dãy đã sắp xếp.",
        "Tìm đoạn con độ dài cố định `K` đạt tổng lớn nhất."
      ],
      pitfalls: [
        {
          wrong: "Dùng cửa sổ trượt tổng với dãy có số âm",
          right: "Dùng tổng tiền tố + cấu trúc hỗ trợ",
          note: "Số âm làm mất tính đơn điệu của tổng khi dịch `l`."
        },
        {
          wrong: "`if (sum > s) sum -= a[l++];`",
          right: "`while (l <= r && sum > s) sum -= a[l++];`",
          note: "Dùng `if` chỉ bỏ 1 phần tử, đoạn có thể vẫn vi phạm."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Cửa sổ trượt tìm đoạn con dài nhất có tổng <= 7 trên a = [2, 3, 1, 4, 2]",
        steps: [
          {
            title: "Bước 1: Mở rộng r = 0..2 → đoạn [0..2] hợp lệ",
            note: "`sum = 2 + 3 + 1 = 6 <= 7`, cập nhật độ dài tốt nhất `best = 3`.",
            blocks: [
              {
                type: "array",
                label: "Cửa sổ [l..r] (sum = 6 <= 7, best = 3)",
                cells: ["2", "3", "1", "4", "2"],
                indices: ["0", "1", "2", "3", "4"],
                active: [0, 1, 2],
                pointers: [{ idx: 0, text: "l" }, { idx: 2, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "sum = 6 <= 7  ⇒  best = max(0, 3) = 3"
              }
            ]
          },
          {
            title: "Bước 2: Mở rộng r = 3 (a[3] = 4) → vượt ngưỡng",
            note: "Thêm `4` khiến `sum = 10 > 7`, cửa sổ `[0..3]` vi phạm điều kiện.",
            blocks: [
              {
                type: "array",
                label: "Cửa sổ [l..r] (sum = 10 > 7)",
                cells: ["2", "3", "1", "4", "2"],
                indices: ["0", "1", "2", "3", "4"],
                active: [0, 1, 2, 3],
                pointers: [{ idx: 0, text: "l" }, { idx: 3, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "sum = 10 > 7  ⇒  cần tăng l để thu hẹp"
              }
            ]
          },
          {
            title: "Bước 3: Thu hẹp l = 0 → 2 để tổng về <= 7",
            note: "Loại `a[0] = 2` (`sum = 8 > 7`), tiếp loại `a[1] = 3` (`sum = 5 <= 7`) → còn `[2..3]`.",
            blocks: [
              {
                type: "array",
                label: "Cửa sổ [l..r] (sum = 5 <= 7, best = 3)",
                cells: ["2", "3", "1", "4", "2"],
                indices: ["0", "1", "2", "3", "4"],
                muted: [0, 1],
                active: [2, 3],
                pointers: [{ idx: 2, text: "l" }, { idx: 3, text: "r" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Bỏ 2 và 3  ⇒  đoạn [2..3] có sum = 5 <= 7"
              }
            ]
          },
          {
            title: "Bước 4: Mở rộng r = 4 (a[4] = 2) → hoàn tất",
            note: "Đoạn `[2..4] = [1, 4, 2]` có `sum = 7 <= 7`, độ dài `3` → kết quả cuối `best = 3`.",
            blocks: [
              {
                type: "array",
                label: "Cửa sổ [l..r] (sum = 7 <= 7, best = 3)",
                cells: ["2", "3", "1", "4", "2"],
                indices: ["0", "1", "2", "3", "4"],
                muted: [0, 1],
                done: [2, 3, 4],
                pointers: [{ idx: 2, text: "l" }, { idx: 4, text: "r" }],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Tìm độ dài đoạn con liên tiếp dài nhất có tổng <= s (dãy không âm)",
          "int cua_so_truot(const std::vector<int>& a, long long s) {",
          "    int n = static_cast<int>(a.size());",
          "    int l = 0, best = 0;",
          "    long long sum = 0;",
          "    for (int r = 0; r < n; ++r) {",
          "        sum += a[r];",
          "        while (l <= r && sum > s) { // Thu hẹp đầu trái đến khi hợp lệ",
          "            sum -= a[l++];",
          "        }",
          "        best = std::max(best, r - l + 1);",
          "    }",
          "    return best;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "nen-toa-do",
      group: "array-tech",
      title: "Nén tọa độ",
      titleEn: "Coordinate Compression",
      complexity: "O(N log N)",
      bounds: "N <= 10^6 | Giá trị |a[i]| <= 10^18",
      idea: [
        "Ánh xạ các giá trị rất lớn hoặc số âm về miền nhỏ `[0..k-1]` mà giữ nguyên thứ tự tương đối.",
        "Giúp dùng mảng đếm, Fenwick Tree hoặc Segment Tree khi bài toán chỉ quan tâm quan hệ `<, =, >`."
      ],
      conditions: [
        "Bài toán chỉ phụ thuộc thứ tự giữa các giá trị, không cần giữ nguyên khoảng cách chênh lệch.",
        "**Ví dụ:** Dãy `[1000, -5, 1000, 42]` nén về `[2, 0, 2, 1]` theo bảng giá trị `[-5, 42, 1000]`."
      ],
      techniques: [
        {
          label: "Dựng bảng giá trị duy nhất",
          detail: "Sao chép sang `vals`, gọi `std::sort` rồi `vals.erase(std::unique(...), vals.end())`."
        },
        {
          label: "Ánh xạ bằng lower_bound",
          detail: "Chỉ số nén của `x` là `std::lower_bound(vals.begin(), vals.end(), x) - vals.begin()`."
        },
        {
          label: "Giải nén giá trị gốc",
          detail: "Khi cần khôi phục giá trị thực để tính hiệu hay in kết quả, truy cập trực tiếp `vals[id]`."
        }
      ],
      applications: [
        "Đưa giá trị `|a[i]| <= 10^9` về `1..N` để cập nhật trên Fenwick Tree / Segment Tree.",
        "Nén tọa độ `x, y` trong bài toán hình học quét đường (Sweep Line) hoặc mảng hiệu lớn.",
        "Đếm cặp nghịch thế và đếm tần suất bằng mảng tĩnh khi miền giá trị quá rộng."
      ],
      pitfalls: [
        {
          wrong: "Gọi `std::unique` trước `std::sort`",
          right: "Gọi `std::sort` rồi mới `std::unique`",
          note: "`std::unique` chỉ xóa các phần tử trùng đứng liền kề."
        },
        {
          wrong: "Chỉ nén mảng ban đầu, bỏ quên truy vấn",
          right: "Gom cả dữ liệu gốc lẫn truy vấn vào `vals`",
          note: "Thiếu giá trị truy vấn trong `vals` làm sai chỉ số nén."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Nén dãy giá trị lớn [1000, -5, 1000, 42] về miền [0..2]",
        blocks: [
          {
            type: "array",
            label: "Dãy gốc a[0..3]",
            cells: ["1000", "-5", "1000", "42"],
            indices: ["0", "1", "2", "3"],
            active: [0, 1, 2, 3],
            style: "cells"
          },
          {
            type: "arrow",
            text: "sort + unique ⇒ vals = [-5 (0), 42 (1), 1000 (2)]  →  tra lower_bound"
          },
          {
            type: "array",
            label: "Dãy sau khi nén (bảo toàn thứ tự <, =, >)",
            cells: ["2", "0", "2", "1"],
            indices: ["0", "1", "2", "3"],
            done: [0, 1, 2, 3],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Nén các giá trị trong a về đoạn [0..k-1] giữ nguyên thứ tự tương đối",
          "std::vector<int> nen_toa_do(const std::vector<long long>& a) {",
          "    std::vector<long long> vals = a;",
          "    std::sort(vals.begin(), vals.end());",
          "    vals.erase(std::unique(vals.begin(), vals.end()), vals.end());",
          "",
          "    std::vector<int> res(a.size());",
          "    for (int i = 0; i < static_cast<int>(a.size()); ++i) {",
          "        res[i] = static_cast<int>(std::lower_bound(vals.begin(), vals.end(), a[i])",
          "                                - vals.begin());",
          "    }",
          "    return res;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "don-dieu",
      group: "array-tech",
      title: "Ngăn xếp & Deque đơn điệu",
      titleEn: "Monotonic Stack & Deque",
      complexity: "O(N) (mỗi phần tử vào/ra tối đa 1 lần)",
      bounds: "N <= 10^6",
      idea: [
        "Duy trì `stack`/`deque` luôn tăng hoặc giảm nghiêm ngặt bằng cách loại bỏ phần tử hết khả năng là đáp án.",
        "Mỗi phần tử chỉ được đẩy vào đúng 1 lần và lấy ra tối đa 1 lần nên tổng thời gian là `O(N)`."
      ],
      conditions: [
        "Cần tìm phần tử lớn/nhỏ hơn gần nhất hai phía hoặc `min/max` trên các cửa sổ trượt liên tiếp.",
        "**Ví dụ:** Với `a = [4, 2, 5, 3]`, phần tử lớn hơn gần nhất bên trái lần lượt là `[-1, 4, -1, 5]`."
      ],
      techniques: [
        {
          label: "Monotonic Stack (Lớn/nhỏ gần nhất)",
          detail: "Trước khi đẩy `i`, `pop` mọi đỉnh `st.top()` không còn thỏa (VD: `a[st.top()] <= a[i]`)."
        },
        {
          label: "Monotonic Deque (Min/Max cửa sổ K)",
          detail: "Loại cuối nếu kém tối ưu hơn `a[i]`, loại đầu nếu `dq.front() <= i - k`; đáp án tại `dq.front()`."
        },
        {
          label: "Lưu chỉ số thay vì giá trị",
          detail: "Luôn lưu chỉ số `i` để kiểm tra hết hạn cửa sổ và tính ngay độ rộng đoạn mở rộng."
        }
      ],
      applications: [
        "Tìm phần tử lớn/nhỏ hơn gần nhất bên trái và bên phải (`Nearest Greater/Smaller`).",
        "Tìm hình chữ nhật diện tích lớn nhất trong biểu đồ cột (Histogram).",
        "Tính `min/max` mọi đoạn độ dài `K` và tối ưu quy hoạch động cửa sổ trượt."
      ],
      pitfalls: [
        {
          wrong: "Lưu giá trị `a[i]` vào `deque`",
          right: "Lưu chỉ số `i` vào `deque`",
          note: "Không có chỉ số sẽ không biết phần tử đầu đã ra khỏi cửa sổ."
        },
        {
          wrong: "`while (a[st.top()] < a[i])` khi cần lớn hơn hẳn",
          right: "`while (a[st.top()] <= a[i])`",
          note: "Giữ lại phần tử bằng nhau làm sai kết quả \"lớn hơn hẳn\"."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Monotonic Stack tìm phần tử lớn hơn gần nhất bên trái trên a = [4, 2, 5, 3]",
        steps: [
          {
            title: "Bước 1: Xét a[0] = 4 → stack rỗng, ans[0] = -1",
            note: "Không có phần tử nào bên trái; đẩy `4` vào ngăn xếp giảm dần.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..3]",
                cells: ["4", "2", "5", "3"],
                indices: ["0", "1", "2", "3"],
                active: [0],
                pointers: [{ idx: 0, text: "i = 0" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Stack rỗng ⇒ ans[0] = -1, push(4)"
              },
              {
                type: "array",
                label: "Stack đơn điệu giảm",
                cells: ["4"],
                active: [0],
                style: "stack"
              }
            ]
          },
          {
            title: "Bước 2: Xét a[1] = 2 → đỉnh 4 > 2, ans[1] = 4",
            note: "Đỉnh `4 > 2` thỏa điều kiện nên giữ nguyên, ghi `ans[1] = 4` rồi đẩy `2`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..3]",
                cells: ["4", "2", "5", "3"],
                indices: ["0", "1", "2", "3"],
                done: [0],
                active: [1],
                pointers: [{ idx: 1, text: "i = 1" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Đỉnh 4 > 2 ⇒ ans[1] = 4, push(2)"
              },
              {
                type: "array",
                label: "Stack đơn điệu giảm",
                cells: ["4", "2"],
                done: [0],
                active: [1],
                style: "stack"
              }
            ]
          },
          {
            title: "Bước 3: Xét a[2] = 5 → pop 2 và 4, ans[2] = -1",
            note: "Cả `2` và `4` đều `<= 5` nên bị loại; stack rỗng → `ans[2] = -1`, đẩy `5`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..3]",
                cells: ["4", "2", "5", "3"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1],
                active: [2],
                pointers: [{ idx: 2, text: "i = 2" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "pop(2), pop(4) vì <= 5 ⇒ ans[2] = -1, push(5)"
              },
              {
                type: "array",
                label: "Stack đơn điệu giảm",
                cells: ["5"],
                active: [0],
                style: "stack"
              }
            ]
          },
          {
            title: "Bước 4: Xét a[3] = 3 → đỉnh 5 > 3, ans[3] = 5",
            note: "Đỉnh `5 > 3` giữ lại, ghi `ans[3] = 5` → kết quả toàn dãy `[-1, 4, -1, 5]`.",
            blocks: [
              {
                type: "array",
                label: "Dãy a[0..3]",
                cells: ["4", "2", "5", "3"],
                indices: ["0", "1", "2", "3"],
                done: [0, 1, 2],
                active: [3],
                pointers: [{ idx: 3, text: "i = 3" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Đỉnh 5 > 3 ⇒ ans[3] = 5, push(3)"
              },
              {
                type: "array",
                label: "Stack đơn điệu giảm",
                cells: ["5", "3"],
                done: [0, 1],
                style: "stack"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<stack>, <vector>",
        snippet: [
          "// Tìm chỉ số phần tử lớn hơn gần nhất bên trái (-1 nếu không có)",
          "std::vector<int> lon_hon_trai(const std::vector<int>& a) {",
          "    int n = static_cast<int>(a.size());",
          "    std::vector<int> ans(n, -1);",
          "    std::stack<int> st; // Lưu chỉ số theo giá trị giảm nghiêm ngặt",
          "    for (int i = 0; i < n; ++i) {",
          "        while (!st.empty() && a[st.top()] <= a[i]) st.pop();",
          "        if (!st.empty()) ans[i] = st.top();",
          "        st.push(i);",
          "    }",
          "    return ans;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // NHÓM 3: SỐ HỌC CƠ BẢN (number-theory)
    // =========================================================================
    {
      id: "sang-nguyen-to",
      group: "number-theory",
      title: "Số nguyên tố & Sàng Eratosthenes",
      titleEn: "Primes & Sieve",
      complexity: "Kiểm tra O(sqrt(N)) | Sàng O(N log log N) | SPF O(log N)",
      bounds: "Kiểm tra N <= 10^12 | Sàng N <= 10^7",
      idea: [
        "Hợp số `N` luôn có ước nguyên tố `<= sqrt(N)`, giúp kiểm tra một số trong `O(sqrt(N))`.",
        "Sàng Eratosthenes gạch bỏ mọi bội của từng số nguyên tố `p` bắt đầu từ `p * p`.",
        "Lưu ước nguyên tố nhỏ nhất `spf[x]` khi sàng giúp phân tích thừa số mọi số `<= N` trong `O(log N)`."
      ],
      conditions: [
        "Dùng sàng khi cần kiểm tra hoặc phân tích thừa số hàng loạt số có giá trị `<= 10^7`.",
        "**Ví dụ:** Sàng `2..12` thu `{2, 3, 5, 7, 11}`; với `spf[12] = 2`, chia liên tiếp cho `spf[x]` ra `2 * 2 * 3`."
      ],
      techniques: [
        {
          label: "Kiểm tra lẻ O(sqrt(N))",
          detail: "Duyệt ước `i` từ `2` với điều kiện `1LL * i * i <= n` để tránh sai số số thực của `sqrt`."
        },
        {
          label: "Sàng Eratosthenes",
          detail: "Chỉ xét `i * i <= n`, đánh dấu hợp số từ `j = i * i` tăng bước `i`."
        },
        {
          label: "Sàng ước nhỏ nhất (SPF)",
          detail: "Gán `spf[j] = i` lần đầu tiên, sau đó lặp `x /= spf[x]` phân tích thừa số trong `O(log N)`."
        }
      ],
      applications: [
        "Liệt kê hoặc đếm số nguyên tố trong đoạn, tính số ước và tổng ước từ `1..N`.",
        "Phân tích thừa số nguyên tố nhanh cho `Q <= 10^6` truy vấn (`x <= 10^7`).",
        "Tiền xử lý cho sàng đoạn `[L..R]`, hàm phi Euler và bài toán bội/ước chung."
      ],
      pitfalls: [
        {
          wrong: "`for (int j = i * i; j <= n; j += i)`",
          right: "Kiểm tra `1LL * i * i <= n` trước vòng lặp",
          note: "Khi `i >= 46341`, tích `i * i` tràn `int` thành số âm."
        },
        {
          wrong: "Quên loại `0` và `1` khỏi tập nguyên tố",
          right: "Gán `is_prime[0] = is_prime[1] = false;`",
          note: "`0` và `1` không phải số nguyên tố nhưng dễ bị bỏ sót."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Sàng Eratosthenes tìm các số nguyên tố trên đoạn [2..12]",
        steps: [
          {
            title: "Bước 1: Chọn p = 2, gạch các bội từ 2*2 = 4",
            note: "Đánh dấu `{4, 6, 8, 10, 12}` là hợp số (mờ).",
            blocks: [
              {
                type: "array",
                label: "Dãy [2..12] sau khi sàng bội của 2",
                cells: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
                active: [0],
                muted: [2, 4, 6, 8, 10],
                pointers: [{ idx: 0, text: "p = 2" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Loại bội của 2 bắt đầu từ 4: {4, 6, 8, 10, 12}"
              }
            ]
          },
          {
            title: "Bước 2: Chọn p = 3, gạch các bội từ 3*3 = 9",
            note: "Chốt `2` là nguyên tố; đánh dấu thêm `9` (`6, 12` đã gạch ở bước trước).",
            blocks: [
              {
                type: "array",
                label: "Dãy [2..12] sau khi sàng bội của 3",
                cells: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
                done: [0],
                active: [1],
                muted: [2, 4, 6, 7, 8, 10],
                pointers: [{ idx: 1, text: "p = 3" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Loại bội của 3 bắt đầu từ 9: {9, 12}"
              }
            ]
          },
          {
            title: "Bước 3: 5*5 = 25 > 12 → dừng sàng, thu kết quả",
            note: "Mọi số chưa bị gạch `{2, 3, 5, 7, 11}` chắc chắn đều là số nguyên tố.",
            blocks: [
              {
                type: "array",
                label: "Các số nguyên tố <= 12 (màu xanh)",
                cells: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
                done: [0, 1, 3, 5, 9],
                muted: [2, 4, 6, 7, 8, 10],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>",
        snippet: [
          "// Sàng ước nguyên tố nhỏ nhất (spf[x] == x nghĩa là x nguyên tố)",
          "std::vector<int> sang_spf(int n) {",
          "    std::vector<int> spf(n + 1, 0);",
          "    for (int i = 2; i <= n; ++i) if (spf[i] == 0) {",
          "        spf[i] = i;",
          "        if (1LL * i * i <= n)",
          "            for (int j = i * i; j <= n; j += i)",
          "                if (spf[j] == 0) spf[j] = i;",
          "    }",
          "    return spf;",
          "}",
          "",
          "// Phân tích x thành thừa số nguyên tố trong O(log x)",
          "std::vector<int> phan_tich(int x, const std::vector<int>& spf) {",
          "    std::vector<int> fac;",
          "    while (x > 1) { fac.push_back(spf[x]); x /= spf[x]; }",
          "    return fac;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "euclid-luy-thua",
      group: "number-theory",
      title: "Euclid, Đồng dư & Lũy thừa nhanh",
      titleEn: "GCD & Binary Exponentiation",
      complexity: "GCD O(log min(a, b)) | Lũy thừa O(log b)",
      bounds: "a, b <= 10^18",
      idea: [
        "Thuật toán Euclid dùng `gcd(a, b) = gcd(b, a % b)` để tìm ước chung lớn nhất trong `O(log min(a, b))`.",
        "Lũy thừa nhị phân tách số mũ `b` theo bit, bình phương cơ số liên tiếp để tính `a^b mod m` trong `O(log b)`.",
        "Với `p` nguyên tố, định lý Fermat nhỏ đổi phép chia modulo thành nhân nghịch đảo `a^(p-2) mod p`."
      ],
      conditions: [
        "Cộng, trừ, nhân giữ nguyên qua modulo; phép chia cần `gcd(a, m) = 1` (thường dùng `m` nguyên tố).",
        "**Ví dụ:** `a^13 = a^(1101_2) = a^8 * a^4 * a^1` chỉ cần 4 bước lặp thay vì 13 phép nhân."
      ],
      techniques: [
        {
          label: "UCLN & BCNN an toàn",
          detail: "Tính `lcm(a, b) = a / gcd(a, b) * b` (chia trước, nhân sau để tránh tràn `long long`)."
        },
        {
          label: "Lũy thừa nhị phân",
          detail: "Lặp khi `b > 0`: nếu `b & 1` thì nhân `res` với `a`, rồi cập nhật `a = a * a % m`, `b >>= 1`."
        },
        {
          label: "Nghịch đảo modulo (Fermat nhỏ)",
          detail: "Khi `p` nguyên tố và `y % p != 0`, `(x / y) % p = x % p * luy_thua(y, p - 2, p) % p`."
        }
      ],
      applications: [
        "Rút gọn phân số, tìm chu kỳ lặp đồng thời (`lcm`) và giải bài toán chia hết.",
        "Tính tổ hợp `C(n, k) mod (10^9 + 7)` bằng giai thừa kết hợp nghịch đảo modulo.",
        "Áp dụng nhân ma trận `A^k` tính số Fibonacci thứ `N <= 10^18` trong `O(log N)`."
      ],
      pitfalls: [
        {
          wrong: "`(a - b) % mod` (khi `a < b`)",
          right: "`((a - b) % mod + mod) % mod`",
          note: "Phép `%` trong C++ trả số âm khi số bị chia âm."
        },
        {
          wrong: "`a * b / ucln(a, b)`",
          right: "`a / ucln(a, b) * b`",
          note: "Nhân `a * b` trước dễ tràn `long long` dù `lcm` vừa."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Tách nhị phân số mũ 13 = (1101)_2 để tính a^13 = a^8 * a^4 * a^1",
        blocks: [
          {
            type: "array",
            label: "Biểu diễn nhị phân của số mũ b = 13",
            cells: ["1", "1", "0", "1"],
            indices: ["bit 3 (8)", "bit 2 (4)", "bit 1 (2)", "bit 0 (1)"],
            active: [0, 1, 3],
            muted: [2],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Mỗi bước bình phương cơ số (a → a^2 → a^4 → a^8), chỉ nhân vào res khi bit = 1"
          },
          {
            type: "array",
            label: "Các thừa số góp vào a^13",
            cells: ["a^8", "a^4", "bỏ qua", "a^1"],
            indices: ["× vào res", "× vào res", "bit = 0", "× vào res"],
            done: [0, 1, 3],
            muted: [2],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<utility>",
        snippet: [
          "// Tìm ước chung lớn nhất bằng thuật toán Euclid lặp",
          "long long ucln(long long a, long long b) {",
          "    while (b != 0) { a %= b; std::swap(a, b); }",
          "    return a;",
          "}",
          "",
          "// Tính (a^b) % mod bằng lũy thừa nhị phân O(log b)",
          "long long luy_thua(long long a, long long b, long long mod) {",
          "    long long res = 1;",
          "    a %= mod;",
          "    while (b > 0) {",
          "        if (b & 1) res = (res * a) % mod; // Bit cuối bằng 1",
          "        a = (a * a) % mod;",
          "        b >>= 1;",
          "    }",
          "    return res; // Nghịch đảo (p nguyên tố): luy_thua(a, p - 2, p)",
          "}"
        ].join("\n")
      }
    },

    {
      id: "so-nguyen-lon",
      group: "number-theory",
      title: "Số nguyên lớn",
      titleEn: "BigInt",
      complexity: "Cộng/Trừ O(L) | Nhân O(L1 * L2)",
      bounds: "Độ dài L <= 10^5 (cộng/trừ) | L <= 10^4 (nhân)",
      idea: [
        "Khi giá trị vượt `long long` (`> 9*10^18`), lưu số bằng chuỗi chữ số `std::string` để tính chính xác tuyệt đối.",
        "Mô phỏng phép cộng, trừ, nhân đặt tính từ hàng đơn vị lên, truyền biến nhớ `carry` sang hàng kế tiếp."
      ],
      conditions: [
        "Cần kết quả nguyên chính xác hoàn toàn với số có hàng chục đến hàng trăm nghìn chữ số.",
        "**Ví dụ:** `\"98\" + \"45\"` cộng từ phải sang trái: `8+5=13` (nhớ `1`), `9+4+1=14` → thu `\"143\"`."
      ],
      techniques: [
        {
          label: "Cộng hai số lớn O(L)",
          detail: "Duyệt hai chỉ số `i, j` từ cuối về đầu, tính `sum = da + db + carry`, ghi `sum % 10`, nhớ `sum / 10`."
        },
        {
          label: "Trừ hai số lớn (a >= b)",
          detail: "Dùng biến mượn `borrow`: khi `da - db - borrow < 0` thì cộng `10` và đặt `borrow = 1`, rồi xóa `'0'` đầu."
        },
        {
          label: "Nhân hai số lớn O(L1 * L2)",
          detail: "Cộng dồn `a[i] * b[j]` vào ô `res[i + j + 1]`, sau đó dồn toàn bộ biến nhớ từ phải sang trái."
        }
      ],
      applications: [
        "Tính số Fibonacci lớn, giai thừa `N!`, tổ hợp hoặc bài toán đếm không lấy modulo.",
        "So sánh hai số nguyên không âm lớn theo độ dài trước, bằng độ dài mới so sánh chuỗi.",
        "Chia số lớn cho số nhỏ (`long long`) bằng cách hạ từng chữ số từ trái sang phải."
      ],
      pitfalls: [
        {
          wrong: "`while (i >= 0 || j >= 0)` (bỏ quên `carry`)",
          right: "`while (i >= 0 || j >= 0 || carry > 0)`",
          note: "Bỏ sót `carry` làm mất chữ số cao nhất (VD `99+1` thành `00`)."
        },
        {
          wrong: "Xóa hết mọi `'0'` ở đầu khi kết quả bằng `0`",
          right: "Giữ lại ít nhất 1 chữ số (`res.size() > 1`)",
          note: "Chuẩn hóa `\"000\"` phải thành `\"0\"`, tránh trả chuỗi rỗng."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Cộng hai số nguyên lớn \"98\" + \"45\" theo từng hàng từ phải sang trái",
        blocks: [
          {
            type: "array",
            label: "Đặt tính theo hàng: 098 + 045",
            cells: ["0 + 0", "9 + 4", "8 + 5"],
            indices: ["hàng trăm", "hàng chục", "hàng đơn vị"],
            active: [2],
            style: "cells"
          },
          {
            type: "arrow",
            text: "8+5 = 13 (viết 3, nhớ 1)  →  9+4+1 = 14 (viết 4, nhớ 1)  →  0+0+1 = 1"
          },
          {
            type: "array",
            label: "Kết quả sau khi đảo chuỗi: \"143\"",
            cells: ["1", "4", "3"],
            indices: ["nhớ vào: 1", "nhớ vào: 1", "nhớ vào: 0"],
            done: [0, 1, 2],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<algorithm>, <string>",
        snippet: [
          "// Cộng hai số nguyên không âm lớn biểu diễn bằng std::string",
          "std::string cong_lon(const std::string& a, const std::string& b) {",
          "    std::string res;",
          "    int i = static_cast<int>(a.size()) - 1;",
          "    int j = static_cast<int>(b.size()) - 1;",
          "    int carry = 0;",
          "    while (i >= 0 || j >= 0 || carry > 0) {",
          "        int sum = carry;",
          "        if (i >= 0) sum += a[i--] - '0';",
          "        if (j >= 0) sum += b[j--] - '0';",
          "        res.push_back(static_cast<char>('0' + sum % 10));",
          "        carry = sum / 10;",
          "    }",
          "    std::reverse(res.begin(), res.end());",
          "    return res;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // NHÓM 4–5: ĐỆ QUY, DUYỆT, THAM LAM & QUY HOẠCH ĐỘNG (search-greedy, dp)
    // =========================================================================
    {
      id: "de-quy",
      group: "search-greedy",
      title: "Đệ quy",
      titleEn: "Recursion",
      complexity: "Tùy số nhánh (O(N), O(log N) hoặc O(2^N))",
      bounds: "Chiều sâu Stack <= 10^5",

      idea: [
        "Quy bài toán lớn về bài toán cùng dạng nhưng kích thước nhỏ hơn.",
        "Gồm **2 thành phần bắt buộc**: *điểm dừng* (`base case`) và *bước gọi lại* (`recursive step`).",
        "Mỗi lời gọi phải thu nhỏ tham số để tiến dần về điểm dừng trong hữu hạn bước."
      ],

      conditions: [
        "Bài toán có cấu trúc tự đồng dạng và đảm bảo kết thúc sau hữu hạn bước gọi.",
        "Chiều sâu Call Stack không vượt giới hạn bộ nhớ (`<= 10^5`) để tránh tràn Stack.",
        "**Ví dụ:** `f(n) = f(n - 1) + f(n - 2)` với điểm dừng `f(0) = 0, f(1) = 1`."
      ],

      techniques: [
        {
          label: "Đệ quy tuyến tính / Chia để trị",
          detail: "Gọi 1 nhánh (`n!`, `gcd`, lũy thừa `O(log n)`) hoặc chia thành các bài toán con độc lập (Merge Sort)."
        },
        {
          label: "Đệ quy có nhớ (Memoization)",
          detail: "Lưu kết quả `memo[n]` khi bài toán con trùng lặp, hạ `O(2^N)` xuống đa thức (cầu nối sang Quy hoạch động)."
        },
        {
          label: "Khử đệ quy",
          detail: "Chuyển sang vòng lặp hoặc `std::stack` tự quản khi chiều sâu gọi quá lớn (`> 10^5`)."
        }
      ],

      applications: [
        "Nền tảng trực tiếp của *Chia để trị* (Merge Sort, lũy thừa nhanh) và *Quay lui & Nhánh cận*.",
        "Xây dựng *Quy hoạch động (Memoization)* từ công thức truy hồi trước khi chuyển sang bảng lặp.",
        "Duyệt cấu trúc phân cấp như cây và đồ thị bằng *DFS*."
      ],

      pitfalls: [
        {
          wrong: "Thiếu hoặc viết sai điểm dừng (base case)",
          right: "Kiểm tra điều kiện dừng ngay đầu hàm",
          note: "Gọi vô hạn gây tràn Call Stack và dừng đột ngột."
        },
        {
          wrong: "`return f(n - 1) + f(n - 2);` (không nhớ)",
          right: "Lưu và tái dùng kết quả `memo[n]`",
          note: "Tính lặp bài toán con làm độ phức tạp bùng nổ `O(2^N)`."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Cây gọi đệ quy tính Fibonacci f(4) và tối ưu bằng ghi nhớ memo[]",
        steps: [
          {
            title: "Bước 1: Cây gọi f(4) phân nhánh — bài toán con f(2) bị gọi lặp 2 lần",
            note: "Không ghi nhớ, `f(4)` gọi `f(3)` và `f(2)`; bên trong `f(3)` lại gọi `f(2)` lần nữa nên cùng nhánh `f(2)` bị tính lại.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "n4", x: 280, y: 35, label: "f(4)", sub: "gốc", state: "normal" },
                  { id: "n3", x: 155, y: 105, label: "f(3)", state: "normal" },
                  { id: "n2r", x: 405, y: 105, label: "f(2)", sub: "lặp #2", state: "active" },
                  { id: "n2l", x: 80, y: 175, label: "f(2)", sub: "lặp #1", state: "active" },
                  { id: "n1l", x: 230, y: 175, label: "f(1)", sub: "= 1", state: "normal" },
                  { id: "n1r", x: 330, y: 175, label: "f(1)", sub: "= 1", state: "normal" },
                  { id: "n0r", x: 480, y: 175, label: "f(0)", sub: "= 0", state: "normal" }
                ],
                edges: [
                  { from: "n4", to: "n3", state: "normal" },
                  { from: "n4", to: "n2r", state: "active" },
                  { from: "n3", to: "n2l", state: "active" },
                  { from: "n3", to: "n1l", state: "normal" },
                  { from: "n2r", to: "n1r", state: "normal" },
                  { from: "n2r", to: "n0r", state: "normal" }
                ]
              },
              {
                type: "arrow",
                text: "Bài toán con `f(2)` bị gọi lặp ở cả hai nhánh ⇒ số lời gọi tăng hàm mũ `O(2^N)`"
              }
            ]
          },
          {
            title: "Bước 2: Tính xong nhánh trái f(2) → lưu memo[2] = 1",
            note: "Trong nhánh `f(3)`, tính `f(2)` lần đầu được `1` và lưu ngay vào `memo[2] = 1` (tô xanh `done`), rồi cộng `f(1) = 1` thu `f(3) = 2`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "n4", x: 280, y: 35, label: "f(4)", sub: "đang chờ", state: "normal" },
                  { id: "n3", x: 155, y: 105, label: "f(3)", sub: "= 2", state: "done" },
                  { id: "n2r", x: 405, y: 105, label: "f(2)", sub: "chờ", state: "normal" },
                  { id: "n2l", x: 80, y: 175, label: "f(2)", sub: "memo[2]=1", state: "done" },
                  { id: "n1l", x: 230, y: 175, label: "f(1)", sub: "= 1", state: "done" }
                ],
                edges: [
                  { from: "n4", to: "n3", state: "active" },
                  { from: "n4", to: "n2r", state: "normal" },
                  { from: "n3", to: "n2l", state: "active" },
                  { from: "n3", to: "n1l", state: "normal" }
                ]
              },
              {
                type: "arrow",
                text: "Lưu `memo[2] = 1` và `memo[3] = 2` ngay sau lần tính đầu tiên"
              }
            ]
          },
          {
            title: "Bước 3: Nhánh phải gặp lại f(2) → lấy ngay từ memo[2], cắt nhánh con",
            note: "Nhánh phải gặp `f(2)` đã có trong `memo[2] = 1` nên trả về ngay trong `O(1)`, không gọi tiếp xuống `f(1)` và `f(0)` (tô mờ).",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "n4", x: 280, y: 35, label: "f(4)", sub: "= 3", state: "done" },
                  { id: "n3", x: 155, y: 105, label: "f(3)", sub: "= 2", state: "done" },
                  { id: "n2r", x: 405, y: 105, label: "f(2)", sub: "nhớ=1", state: "active" },
                  { id: "n2l", x: 80, y: 175, label: "f(2)", sub: "memo[2]=1", state: "done" },
                  { id: "n1l", x: 230, y: 175, label: "f(1)", sub: "= 1", state: "done" },
                  { id: "n1r", x: 330, y: 175, label: "f(1)", sub: "bị cắt", state: "muted" },
                  { id: "n0r", x: 480, y: 175, label: "f(0)", sub: "bị cắt", state: "muted" }
                ],
                edges: [
                  { from: "n4", to: "n3", state: "normal" },
                  { from: "n4", to: "n2r", state: "active" },
                  { from: "n3", to: "n2l", state: "normal" },
                  { from: "n3", to: "n1l", state: "normal" },
                  { from: "n2r", to: "n1r", state: "dashed" },
                  { from: "n2r", to: "n0r", state: "dashed" }
                ]
              },
              {
                type: "arrow",
                text: "Lấy ngay `memo[2] = 1` trong `O(1)` ⇒ `f(4) = 2 + 1 = 3`, hạ xuống `O(N)`"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<vector>",
        snippet: [
          "const long long CHUA_TINH = -1;",
          "",
          "// Đệ quy có nhớ tính Fibonacci thứ n (memo khởi tạo bằng CHUA_TINH)",
          "long long fib_nho(int n, std::vector<long long>& memo) {",
          "    if (n <= 1) return n;                     // Điểm dừng (base case)",
          "    if (memo[n] != CHUA_TINH) return memo[n]; // Tái dùng kết quả O(1)",
          "    return memo[n] = fib_nho(n - 1, memo) + fib_nho(n - 2, memo);",
          "}",
          "",
          "// Đệ quy chia để trị tính (a^b) % mod trong O(log b)",
          "long long luy_thua_dq(long long a, long long b, long long mod) {",
          "    if (b == 0) return 1 % mod;               // Điểm dừng",
          "    long long half = luy_thua_dq(a, b / 2, mod);",
          "    long long res = (half * half) % mod;",
          "    return (b & 1) ? (res * (a % mod)) % mod : res;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "bitmask",
      group: "search-greedy",
      title: "Thao tác Bit & Bitmask",
      titleEn: "Bitwise & Bitmask",
      complexity: "O(1) / phép bit | O(N · 2^N) duyệt tập con",
      bounds: "N <= 20 (duyệt 2^N) | N <= 60 (lưu 64-bit)",

      idea: [
        "Mỗi số nguyên `mask` trong `0..(1 << n) - 1` biểu diễn một tập con của `n` phần tử.",
        "Bit thứ `i` bằng `1` nghĩa là chọn phần tử `i`, bằng `0` nghĩa là bỏ qua.",
        "Phép toán bit xử lý trạng thái trong `O(1)` thay vì dùng mảng `bool`."
      ],

      conditions: [
        "Số phần tử `N <= 20` khi cần duyệt hết `2^N` tập con (`2^20 ≈ 10^6`).",
        "Khi `i >= 31`, phải dùng `1LL << i` (`long long`) để tránh tràn `int` 32-bit.",
        "**Ví dụ:** `mask = 11` (nhị phân `1011₂`) biểu diễn tập con `{0, 1, 3}` vì các bit `0, 1, 3` bằng `1`."
      ],

      techniques: [
        {
          label: "4 phép toán bit cơ bản",
          detail: "Kiểm tra `(mask >> i) & 1`, bật `mask | (1 << i)`, tắt `mask & ~(1 << i)`, đảo `mask ^ (1 << i)`."
        },
        {
          label: "Duyệt mọi tập con 0..(1 << n) - 1",
          detail: "Chạy vòng lặp `mask` từ `0` đến `(1 << n) - 1` rồi kiểm tra từng bit `i` để xử lý phần tử được chọn."
        },
        {
          label: "Mẹo bit thường dùng",
          detail: "Xóa bit `1` thấp nhất `mask & (mask - 1)`, tách bit thấp nhất `mask & -mask`, đếm bit `1` bằng `__builtin_popcount(mask)`."
        }
      ],

      applications: [
        "Vét cạn toàn bộ tập con để kiểm tra tổng, chia nhóm hoặc tìm cấu hình tối ưu khi `N <= 20`.",
        "Nén tập các phần tử đã thăm thành một chỉ số nguyên trong quy hoạch động trạng thái.",
        "Kiểm tra chẵn lẻ (`x & 1`), nhân chia lũy thừa `2` (`x << k`, `x >> k`), khử cặp trùng bằng `XOR`."
      ],

      pitfalls: [
        {
          wrong: "if (mask & (1 << i) == 1)",
          right: "if ((mask >> i) & 1)",
          note: "Phép `==` ưu tiên cao hơn `&`, gây sai điều kiện kiểm tra bit."
        },
        {
          wrong: "1 << 35 // tràn int 32-bit",
          right: "1LL << 35 // kiểu long long",
          note: "Hằng `1` mặc định là `int`, dịch quá `30` bit sẽ tràn số."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Biểu diễn tập con bằng số nguyên mask = 11 (nhị phân 1011₂ với n = 4)",
        blocks: [
          {
            type: "array",
            label: "Các bit của mask = 11 (từ bit 3 đến bit 0)",
            cells: ["1", "0", "1", "1"],
            indices: ["bit 3 (8)", "bit 2 (4)", "bit 1 (2)", "bit 0 (1)"],
            active: [0, 2, 3],
            muted: [1],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Kiểm tra `(mask >> i) & 1 == 1` tại `i ∈ {0, 1, 3}` ⇒ tập con tương ứng"
          },
          {
            type: "array",
            label: "Tập con {0, 1, 3} trích từ mảng a = [10, 20, 30, 40]",
            cells: ["a[0] = 10", "a[1] = 20", "a[3] = 40"],
            indices: ["i = 0", "i = 1", "i = 3"],
            done: [0, 1, 2],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<vector>",
        snippet: [
          "// Đếm số tập con của a có tổng đúng bằng target (n <= 20)",
          "int dem_tap_con(const std::vector<int>& a, int target) {",
          "    int n = static_cast<int>(a.size());",
          "    int cnt = 0;",
          "    for (int mask = 0; mask < (1 << n); ++mask) {",
          "        long long sum = 0;",
          "        for (int i = 0; i < n; ++i) {",
          "            if ((mask >> i) & 1) sum += a[i]; // Bit i bật => chọn a[i]",
          "        }",
          "        if (sum == target) ++cnt;",
          "    }",
          "    return cnt;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "quay-lui-nhanh-can",
      group: "search-greedy",
      title: "Quay lui & Nhánh cận",
      titleEn: "Backtracking & Branch and Bound",
      complexity: "O(b^d) xấu nhất (giảm mạnh khi cắt nhánh)",
      bounds: "N <= 10 (hoán vị) | N <= 25 (có cắt nhánh)",

      idea: [
        "Quay lui xây dựng lời giải theo từng bước: thử phương án, đệ quy rồi hoàn tác trạng thái.",
        "Nhánh cận ước lượng cận lạc quan của nhánh hiện tại và cắt bỏ ngay nếu không vượt được `best`.",
        "Sắp xếp ứng viên theo thứ tự triển vọng giúp tìm sớm `best` tốt để cắt nhánh sâu hơn."
      ],

      conditions: [
        "Lời giải biểu diễn được thành dãy quyết định `x[1..n]` và kiểm tra hợp lệ từng phần.",
        "Hàm cận lạc quan phải tính nhanh trong `O(1)` và không bao giờ bỏ sót nghiệm tối ưu.",
        "**Ví dụ:** Chọn tập con từ `[6, 5, 4]` tổng `<= 10` lớn nhất: nếu `cur + suf[i] <= best` thì cắt nhánh."
      ],

      techniques: [
        {
          label: "Khung thử – đệ quy – hoàn tác",
          detail: "Đánh dấu `used[v] = true` trước khi gọi đệ quy và trả `used[v] = false` ngay khi quay về."
        },
        {
          label: "Cắt nhánh theo cận lạc quan",
          detail: "Với bài tìm max, dừng nhánh ngay khi `cur + bound <= best`; với bài tìm min, dừng khi `cur + bound >= best`."
        },
        {
          label: "Sắp xếp ứng viên trước khi duyệt",
          detail: "Sắp giảm dần trọng số hoặc giá trị giúp chạm sớm kỷ lục `best` cao và loại nhanh nhánh kém."
        }
      ],

      applications: [
        "Sinh cấu hình tổ hợp: hoán vị, tổ hợp, xếp `N` quân hậu, giải Sudoku.",
        "Tối ưu tổ hợp cỡ nhỏ như bài toán người du lịch (`TSP`) với `N <= 16`.",
        "Chọn tập hợp có ràng buộc phức tạp khi không gian trạng thái quy hoạch động quá lớn."
      ],

      pitfalls: [
        {
          wrong: "used[v] = true; dfs(i + 1); // quên hoàn tác",
          right: "used[v] = true; dfs(i + 1); used[v] = false;",
          note: "Quên hoàn tác làm trạng thái nhánh trước làm hỏng các nhánh sau."
        },
        {
          wrong: "Ước lượng cận quá chặt (nhỏ hơn giá trị thực đạt được)",
          right: "Đảm bảo cận luôn >= nghiệm tốt nhất của nhánh (bài max)",
          note: "Cận sai sẽ cắt nhầm nhánh chứa đáp án tối ưu."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Cây tìm kiếm + cắt nhánh chọn tập con từ a = [6, 5, 4] có tổng <= 10 lớn nhất",
        steps: [
          {
            title: "Bước 1: Thử chọn 6 rồi chọn 5 → tổng 11 > 10, quay lui ngay",
            note: "Từ gốc `s = 0`, chọn `6` được `s = 6`. Thử chọn tiếp `5` được `11 > 10` (vi phạm giới hạn) nên quay lui về nút `s = 6`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "r", x: 280, y: 35, label: "s=0", sub: "gốc", state: "done" },
                  { id: "c1", x: 140, y: 105, label: "s=6", sub: "i=1", state: "active" },
                  { id: "c0", x: 415, y: 105, label: "s=0", sub: "chờ", state: "normal" },
                  { id: "l1", x: 75, y: 175, label: "11", sub: "vượt 10", state: "muted" }
                ],
                edges: [
                  { from: "r", to: "c1", label: "+6", state: "active" },
                  { from: "r", to: "c0", label: "+0", state: "normal" },
                  { from: "c1", to: "l1", label: "+5", state: "dashed" }
                ]
              }
            ]
          },
          {
            title: "Bước 2: Hoàn tác 5, bỏ 5 và chọn 4 → cập nhật best = 10",
            note: "Quay lại `s = 6`, chuyển sang phương án bỏ `5` và chọn `4` thu được tổng `10 <= 10`, cập nhật kỷ lục `best = 10`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "r", x: 280, y: 35, label: "s=0", sub: "gốc", state: "done" },
                  { id: "c1", x: 140, y: 105, label: "s=6", sub: "i=1", state: "done" },
                  { id: "c0", x: 415, y: 105, label: "s=0", sub: "chờ", state: "normal" },
                  { id: "l1", x: 75, y: 175, label: "11", sub: "vượt 10", state: "muted" },
                  { id: "l2", x: 205, y: 175, label: "10", sub: "best=10", state: "done" }
                ],
                edges: [
                  { from: "r", to: "c1", label: "+6", state: "active" },
                  { from: "r", to: "c0", label: "+0", state: "normal" },
                  { from: "c1", to: "l1", label: "+5", state: "dashed" },
                  { from: "c1", to: "l2", label: "+4", state: "active" }
                ]
              }
            ]
          },
          {
            title: "Bước 3: Sang nhánh bỏ 6 → cận 0 + (5 + 4) = 9 <= 10, cắt toàn nhánh",
            note: "Tổng tối đa còn lại là `5 + 4 = 9 <= best (10)`. Cắt ngay tại nút `s = 0` mà không cần duyệt hai nhánh con phía dưới.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "r", x: 280, y: 35, label: "s=0", sub: "gốc", state: "done" },
                  { id: "c1", x: 140, y: 105, label: "s=6", sub: "xong", state: "done" },
                  { id: "c0", x: 415, y: 105, label: "s=0", sub: "cận 9", state: "active" },
                  { id: "l1", x: 75, y: 175, label: "11", sub: "vượt 10", state: "muted" },
                  { id: "l2", x: 205, y: 175, label: "10", sub: "best=10", state: "done" },
                  { id: "r1", x: 345, y: 175, label: "5", sub: "bị cắt", state: "muted" },
                  { id: "r2", x: 485, y: 175, label: "0", sub: "bị cắt", state: "muted" }
                ],
                edges: [
                  { from: "r", to: "c1", label: "+6", state: "normal" },
                  { from: "r", to: "c0", label: "+0", state: "active" },
                  { from: "c1", to: "l1", label: "+5", state: "dashed" },
                  { from: "c1", to: "l2", label: "+4", state: "normal" },
                  { from: "c0", to: "r1", label: "+5", state: "dashed" },
                  { from: "c0", to: "r2", label: "+0", state: "dashed" }
                ]
              }
            ]
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Chọn tập con tổng <= limit lớn nhất (suf[i] = tổng a[i..n-1], suf[n] = 0)",
          "void tim_max(int i, int cur, int limit, const std::vector<int>& a,",
          "             const std::vector<int>& suf, int& best) {",
          "    if (cur > limit) return;               // Vượt giới hạn => quay lui",
          "    if (cur + suf[i] <= best) return;      // Cắt nhánh theo cận trên",
          "    if (i == static_cast<int>(a.size())) {",
          "        best = std::max(best, cur);",
          "        return;",
          "    }",
          "    tim_max(i + 1, cur + a[i], limit, a, suf, best); // Thử chọn a[i]",
          "    tim_max(i + 1, cur, limit, a, suf, best);        // Hoàn tác, bỏ a[i]",
          "}"
        ].join("\n")
      }
    },

    {
      id: "tham-lam",
      group: "search-greedy",
      title: "Tham lam",
      titleEn: "Greedy",
      complexity: "O(N log N) (chủ yếu do sắp xếp)",
      bounds: "N <= 10^5 .. 10^6",

      idea: [
        "Mỗi bước chọn phương án cục bộ tối ưu theo một tiêu chí cố định và không quay lui.",
        "Thường sắp xếp dữ liệu theo tiêu chí phù hợp hoặc dùng `std::priority_queue` để lấy ứng viên tốt nhất.",
        "Chỉ đảm bảo đúng khi chứng minh được tính chất đổi chỗ (không tạo nghiệm xấu hơn)."
      ],

      conditions: [
        "Mọi nghiệm tối ưu đều đổi chỗ được để chứa lựa chọn tham lam mà không giảm kết quả.",
        "**Phản ví dụ:** Đổi tiền `{1, 3, 4}` với `S = 6`: tham lam lấy `4+1+1` (3 tờ), tối ưu là `3+3` (2 tờ).",
        "**Ví dụ đúng:** Chọn nhiều đoạn `[l, r]` không giao nhau nhất bằng cách sắp tăng dần theo `r`."
      ],

      techniques: [
        {
          label: "Sắp xếp theo tiêu chí tham lam",
          detail: "Sắp các đối tượng theo đầu mút kết thúc `r`, tỉ lệ `val / wt` hoặc thời hạn rồi duyệt một lượt."
        },
        {
          label: "Kiểm chứng bằng phép đổi chỗ",
          detail: "Thử phản ví dụ nhỏ và kiểm tra xem tráo lựa chọn tối ưu bằng lựa chọn tham lam có giữ nguyên tính hợp lệ không."
        },
        {
          label: "Tham lam động với Heap",
          detail: "Dùng `std::priority_queue` khi tập ứng viên thay đổi liên tục như bài toán gộp dây hoặc lập lịch."
        }
      ],

      applications: [
        "Lập lịch: chọn tối đa đoạn không giao nhau, số phòng họp tối thiểu, tối thiểu thời gian chờ.",
        "Gộp phần tử chi phí nhỏ nhất (cây Huffman), chia đoạn tuyến tính thỏa điều kiện.",
        "Nền tảng của các thuật toán đồ thị kinh điển: Kruskal, Prim, Dijkstra."
      ],

      pitfalls: [
        {
          wrong: "Sắp đoạn theo độ dài (r - l) tăng dần",
          right: "Sắp đoạn theo đầu mút phải r tăng dần",
          note: "Đoạn ngắn có thể nằm giữa và chặn mất hai đoạn ở hai bên."
        },
        {
          wrong: "Dùng tham lam cho mọi bài đổi tiền / cái túi 0/1",
          right: "Thử phản ví dụ; nếu sai chuyển sang QHĐ",
          note: "Thiếu tính chất đổi chỗ sẽ cho nghiệm cục bộ nhưng sai toàn cục."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Chọn tối đa đoạn [l, r] không giao nhau: sắp tăng dần theo đầu mút phải r",
        blocks: [
          {
            type: "array",
            label: "Các đoạn đã sắp tăng dần theo r",
            cells: ["[1, 3]", "[2, 5]", "[4, 6]", "[5, 8]", "[7, 9]"],
            indices: ["r = 3", "r = 5", "r = 6", "r = 8", "r = 9"],
            done: [0, 2, 4],
            muted: [1, 3],
            pointers: [
              { idx: 0, text: "chọn" },
              { idx: 2, text: "chọn" },
              { idx: 4, text: "chọn" }
            ],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Giữ `last_r`: lấy `[1,3]` (`last_r=3`) → bỏ `[2,5]` (`2 < 3`) → lấy `[4,6]` → bỏ `[5,8]` → lấy `[7,9]`"
          },
          {
            type: "array",
            label: "Tập đoạn tối ưu (3 đoạn không giao nhau)",
            cells: ["[1, 3]", "[4, 6]", "[7, 9]"],
            indices: ["mốc = 3", "4 >= 3", "7 >= 6"],
            done: [0, 1, 2],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<algorithm>, <utility>, <vector>",
        snippet: [
          "// Chọn tối đa số đoạn [l, r] không giao nhau (l >= last_r)",
          "int chon_doan(std::vector<std::pair<int, int>>& seg) {",
          "    // Sắp tăng dần theo đầu mút kết thúc r (second)",
          "    std::sort(seg.begin(), seg.end(),",
          "              [](const std::pair<int, int>& a, const std::pair<int, int>& b) {",
          "                  return a.second < b.second;",
          "              });",
          "    int cnt = 0, last_r = -1000000000;",
          "    for (int i = 0; i < static_cast<int>(seg.size()); ++i) {",
          "        if (seg[i].first >= last_r) {",
          "            ++cnt;",
          "            last_r = seg[i].second; // Cập nhật mốc kết thúc nhỏ nhất",
          "        }",
          "    }",
          "    return cnt;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "qhd-1d",
      group: "dp",
      title: "Quy hoạch động 1 chiều",
      titleEn: "1D Dynamic Programming",
      complexity: "O(N) thời gian, O(N) hoặc O(1) bộ nhớ",
      bounds: "N <= 10^6 .. 10^7",

      idea: [
        "Lưu kết quả bài toán con chồng lắp vào mảng `dp[i]` để tái sử dụng thay vì tính lại.",
        "Gồm 3 thành phần cốt lõi: định nghĩa trạng thái `dp[i]`, giá trị cơ sở và công thức chuyển.",
        "Khi `dp[i]` chỉ phụ thuộc vài trạng thái ngay trước nó, có thể nén bộ nhớ xuống `O(1)`."
      ],

      conditions: [
        "Bài toán có cấu trúc con tối ưu và các bài toán con lặp lại nhiều lần.",
        "Các trạng thái tính được theo thứ tự tuyến tính từ nhỏ đến lớn không tạo chu trình.",
        "**Ví dụ:** Tổng đoạn con lớn nhất (Kadane): `dp[i] = max(a[i], dp[i - 1] + a[i])`."
      ],

      techniques: [
        {
          label: "Định nghĩa trạng thái tại vị trí i",
          detail: "Đặt `dp[i]` là kết quả cho tiền tố `0..i` hoặc đoạn kết thúc đúng tại `i` để dễ viết công thức chuyển."
        },
        {
          label: "Khởi tạo bài toán cơ sở",
          detail: "Gán chính xác giá trị biên `dp[0]`, `dp[1]` trước vòng lặp để tránh truy cập chỉ số âm."
        },
        {
          label: "Nén bộ nhớ O(1)",
          detail: "Thay mảng `dp[]` bằng 1–2 biến lăn khi mỗi bước chỉ cần `dp[i - 1]` (Kadane) hoặc `dp[i - 2]` (leo bậc)."
        }
      ],

      applications: [
        "Tìm tổng đoạn con liên tiếp lớn nhất (Kadane) và chọn phần tử không kề nhau tổng lớn nhất.",
        "Đếm số cách leo bậc thang, lát gạch `2 × N` hoặc phân tách dãy theo bước nhảy.",
        "Tìm chi phí nhỏ nhất di chuyển dọc dãy từ vị trí `1` tới `N` (Frog Jump)."
      ],

      pitfalls: [
        {
          wrong: "long long ans = 0; // khi mọi a[i] < 0",
          right: "long long ans = a[0];",
          note: "Khởi tạo `ans = 0` sai khi dãy toàn số âm."
        },
        {
          wrong: "return dp[n - 1]; // cho bài Kadane",
          right: "return max(dp[0..n - 1]);",
          note: "Đoạn con tối ưu có thể kết thúc ở bất kỳ vị trí `i` nào."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Thuật toán Kadane: dp[i] = max(a[i], dp[i - 1] + a[i]) là tổng đoạn con lớn nhất kết thúc tại i",
        blocks: [
          {
            type: "array",
            label: "Mảng đầu vào a[0..5]",
            cells: ["-2", "3", "-1", "4", "-5", "2"],
            indices: ["0", "1", "2", "3", "4", "5"],
            active: [1, 2, 3],
            style: "cells"
          },
          {
            type: "arrow",
            text: "`dp[i] = max(a[i], dp[i - 1] + a[i])` ⇒ bắt đầu lại tại `a[1] = 3`, mở rộng tới `a[3] = 4`"
          },
          {
            type: "array",
            label: "Mảng trạng thái dp[0..5] (đáp án = max = 6)",
            cells: ["-2", "3", "2", "6", "1", "3"],
            indices: ["0", "1", "2", "3", "4", "5"],
            active: [1, 2],
            done: [3],
            pointers: [{ idx: 3, text: "max = 6" }],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Tổng đoạn con liên tiếp khác rỗng lớn nhất (Kadane - QHĐ 1D nén O(1))",
          "long long kadane(const std::vector<int>& a) {",
          "    long long cur = a[0]; // dp[i]: tổng lớn nhất kết thúc tại i",
          "    long long best = a[0];",
          "    for (int i = 1; i < static_cast<int>(a.size()); ++i) {",
          "        // Hoặc nối tiếp đoạn trước, hoặc bắt đầu đoạn mới tại a[i]",
          "        cur = std::max(static_cast<long long>(a[i]), cur + a[i]);",
          "        best = std::max(best, cur);",
          "    }",
          "    return best;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "lis-lcs",
      group: "dp",
      title: "Dãy con tăng & Xâu con chung dài nhất",
      titleEn: "LIS & LCS",
      complexity: "LIS: O(N^2) hoặc O(N log N) | LCS: O(N · M)",
      bounds: "LIS: N <= 10^5 | LCS: N, M <= 3000",

      idea: [
        "`LIS` cơ bản đặt `dp[i]` là độ dài dãy con tăng dài nhất kết thúc tại `i`, tốn `O(N^2)`.",
        "`LIS` `O(N log N)` duy trì `tail[k]`: giá trị cuối nhỏ nhất của dãy tăng độ dài `k + 1`.",
        "`LCS` đặt `dp[i][j]` là độ dài xâu con chung dài nhất của tiền tố `s[0..i-1]` và `t[0..j-1]`."
      ],

      conditions: [
        "Dãy con (`subsequence`) giữ nguyên thứ tự tương đối nhưng không yêu cầu phần tử liên tiếp.",
        "`LIS` tăng ngặt dùng `std::lower_bound`; tăng không giảm dùng `std::upper_bound` trên `tail[]`.",
        "**Ví dụ:** `LCS(\"ABC\", \"AC\") = 2` (`\"AC\"`); `LIS([3, 1, 4, 2, 5]) = 3` (`[1, 2, 5]`)."
      ],

      techniques: [
        {
          label: "LIS O(N log N) với std::lower_bound",
          detail: "Với mỗi `x`, tìm vị trí đầu tiên `tail[pos] >= x` bằng `std::lower_bound` để ghi đè hoặc nối cuối mảng."
        },
        {
          label: "Công thức chuyển LCS 2D",
          detail: "Nếu `s[i - 1] == t[j - 1]` thì `dp[i][j] = dp[i - 1][j - 1] + 1`; ngược lại lấy `max(dp[i - 1][j], dp[i][j - 1])`."
        },
        {
          label: "Truy vết nghiệm",
          detail: "Với `LCS`, lùi từ `(n, m)` theo đường chéo khi khớp ký tự hoặc hướng ô lớn hơn để khôi phục xâu chung."
        }
      ],

      applications: [
        "Tìm dãy con tăng/giảm dài nhất, số phần tử ít nhất cần xóa để dãy trở thành đơn điệu.",
        "So khớp độ tương đồng hai xâu, tìm xâu con đối xứng dài nhất bằng `LCS(s, reverse(s))`.",
        "Bài toán xếp hộp lồng nhau 2 chiều: sắp theo chiều thứ nhất rồi tính `LIS` theo chiều thứ hai."
      ],

      pitfalls: [
        {
          wrong: "In trực tiếp mảng tail[] làm dãy LIS",
          right: "Lưu vị trí tiền nhiệm parent[] để truy vết",
          note: "Mảng `tail[]` chỉ đúng về độ dài, không giữ nguyên thứ tự dãy."
        },
        {
          wrong: "Dùng std::lower_bound cho dãy tăng không giảm",
          right: "Dùng std::upper_bound cho tăng không giảm",
          note: "`lower_bound` ghi đè phần tử bằng `x` nên chỉ tạo dãy tăng ngặt."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Điền bảng 2D LCS cho hai xâu s = \"ABC\" và t = \"AC\"",
        steps: [
          {
            title: "Bước 1: Khởi tạo biên 0 và tính hàng 'A'",
            note: "Hàng `0` và cột `0` bằng `0` (xâu rỗng). Tại `(1, 1)` có `'A' == 'A'` nên `dp[1][1] = dp[0][0] + 1 = 1`; tại `(1, 2)` khác nhau nên lấy `max(0, 1) = 1`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] sau hàng đầu tiên",
                cols: ["∅", "A", "C"],
                rows: [
                  { label: "∅", cells: ["0", "0", "0"] },
                  { label: "A", cells: ["0", "1", "1"] },
                  { label: "B", cells: ["0", "·", "·"] },
                  { label: "C", cells: ["0", "·", "·"] }
                ],
                done: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [3, 0]],
                active: [[1, 1], [1, 2]]
              },
              {
                type: "arrow",
                text: "`'A' == 'A'` ⇒ `dp[1][1] = dp[0][0] + 1 = 1`; `'A' != 'C'` ⇒ `dp[1][2] = max(0, 1) = 1`"
              }
            ]
          },
          {
            title: "Bước 2: Điền hàng 'B' (không khớp ký tự nào của t)",
            note: "Vì `'B'` khác cả `'A'` lẫn `'C'`, mỗi ô kế thừa giá trị lớn hơn từ ô trên hoặc ô trái: `dp[2][1] = 1`, `dp[2][2] = 1`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] sau hàng 'B'",
                cols: ["∅", "A", "C"],
                rows: [
                  { label: "∅", cells: ["0", "0", "0"] },
                  { label: "A", cells: ["0", "1", "1"] },
                  { label: "B", cells: ["0", "1", "1"] },
                  { label: "C", cells: ["0", "·", "·"] }
                ],
                done: [[1, 1], [1, 2]],
                active: [[2, 1], [2, 2]]
              },
              {
                type: "arrow",
                text: "`'B'` không khớp ⇒ `dp[2][j] = max(dp[1][j], dp[2][j - 1]) = 1`"
              }
            ]
          },
          {
            title: "Bước 3: Điền hàng 'C' — khớp tại (3, 2) cho LCS = 2",
            note: "Tại `(3, 2)` có `'C' == 'C'` nên `dp[3][2] = dp[2][1] + 1 = 2`. Đáp án cuối cùng ở góc dưới phải là `2` (xâu `\"AC\"`).",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] hoàn tất (đáp án = 2)",
                cols: ["∅", "A", "C"],
                rows: [
                  { label: "∅", cells: ["0", "0", "0"] },
                  { label: "A", cells: ["0", "1", "1"] },
                  { label: "B", cells: ["0", "1", "1"] },
                  { label: "C", cells: ["0", "1", "2"] }
                ],
                done: [[1, 1], [2, 1], [3, 1]],
                active: [[3, 2]]
              },
              {
                type: "arrow",
                text: "`'C' == 'C'` ⇒ `dp[3][2] = dp[2][1] + 1 = 2` (xâu con chung `\"AC\"`)"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<algorithm>, <string>, <vector>",
        snippet: [
          "// LIS tăng ngặt O(N log N) dùng tail[] và std::lower_bound",
          "int lis_len(const std::vector<int>& a) {",
          "    std::vector<int> tail;",
          "    for (int x : a) {",
          "        auto it = std::lower_bound(tail.begin(), tail.end(), x);",
          "        if (it == tail.end()) tail.push_back(x); else *it = x;",
          "    }",
          "    return static_cast<int>(tail.size());",
          "}",
          "// LCS 2D O(N * M) cho hai xâu s, t",
          "int lcs_len(const std::string& s, const std::string& t) {",
          "    int n = static_cast<int>(s.size()), m = static_cast<int>(t.size());",
          "    std::vector<std::vector<int>> dp(n + 1, std::vector<int>(m + 1, 0));",
          "    for (int i = 1; i <= n; ++i)",
          "        for (int j = 1; j <= m; ++j)",
          "            dp[i][j] = (s[i - 1] == t[j - 1]) ? dp[i - 1][j - 1] + 1 : std::max(dp[i - 1][j], dp[i][j - 1]);",
          "    return dp[n][m];",
          "}"
        ].join("\n")
      }
    },

    {
      id: "cai-tui",
      group: "dp",
      title: "Bài toán Cái túi",
      titleEn: "Knapsack DP",
      complexity: "O(N · W) thời gian, O(W) bộ nhớ",
      bounds: "N · W <= 10^7",

      idea: [
        "Đặt `dp[w]` là giá trị lớn nhất đạt được với tổng khối lượng không vượt quá `w`.",
        "Xét từng vật `(wt[i], val[i])`, cập nhật `dp[w] = max(dp[w], dp[w - wt[i]] + val[i])`.",
        "Chiều duyệt `w` quyết định số lần chọn: duyệt ngược cho 0/1, duyệt xuôi cho không giới hạn."
      ],

      conditions: [
        "Khối lượng là số nguyên dương và tích `N · W` nằm trong giới hạn tính toán (`<= 10^7`).",
        "Nếu `W` lớn (`10^9`) nhưng tổng giá trị `V` nhỏ (`<= 10^5`), đổi sang `dp[v]` = khối lượng nhỏ nhất.",
        "**Ví dụ:** Túi `W = 5`, hai vật `(wt=2, val=3)` và `(wt=3, val=4)` cho giá trị tối đa `dp[5] = 7`."
      ],

      techniques: [
        {
          label: "0/1 Knapsack — duyệt ngược w",
          detail: "Duyệt `w` từ `W` về `wt[i]` để `dp[w - wt[i]]` luôn là giá trị lượt trước, đảm bảo chọn mỗi vật tối đa 1 lần."
        },
        {
          label: "Unbounded Knapsack — duyệt xuôi w",
          detail: "Duyệt `w` từ `wt[i]` lên `W` để cho phép tái dùng kết quả vừa cập nhật, tức chọn vật `i` nhiều lần."
        },
        {
          label: "Biến thể Subset Sum",
          detail: "Khi chỉ cần kiểm tra tạo được tổng `w` hay không, dùng mảng `bool` với `dp[w] |= dp[w - a[i]]`."
        }
      ],

      applications: [
        "Tối đa hóa giá trị trong giới hạn tải trọng, chia tập thành 2 phần chênh lệch tổng nhỏ nhất.",
        "Bài toán đổi tiền: đếm số cách hoặc tìm số tờ ít nhất tạo tổng `S` (Unbounded Knapsack).",
        "Cái túi giới hạn số lượng từng vật kết hợp tách nhị phân (`1, 2, 4, ...`)."
      ],

      pitfalls: [
        {
          wrong: "for (int w = wt[i]; w <= cap; ++w) // trong 0/1 Knapsack",
          right: "for (int w = cap; w >= wt[i]; --w)",
          note: "Duyệt xuôi làm cùng một vật bị cộng dồn nhiều lần trong một lượt."
        },
        {
          wrong: "int dp[MAXW]; // khi tổng giá trị vượt 2·10^9",
          right: "long long dp[MAXW];",
          note: "Tổng giá trị nhiều vật dễ tràn kiểu `int` 32-bit."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Cập nhật mảng dp[0..5] cho 0/1 Knapsack — lý do bắt buộc duyệt ngược từ W về wt[i]",
        steps: [
          {
            title: "Bước 1: Khởi tạo dp[0..5] = 0, chuẩn bị xét vật 1 (wt = 2, val = 3)",
            note: "Bắt đầu duyệt ngược `w = 5 → 2` để mỗi ô `dp[w]` luôn đọc `dp[w - 2]` của trạng thái cũ trước khi xét vật 1.",
            blocks: [
              {
                type: "array",
                label: "Mảng dp[0..5] ban đầu",
                cells: ["0", "0", "0", "0", "0", "0"],
                indices: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
                style: "cells"
              },
              {
                type: "arrow",
                text: "Xét vật 1 `(wt = 2, val = 3)`: duyệt ngược `w = 5 → 4 → 3 → 2`"
              }
            ]
          },
          {
            title: "Bước 2: Cập nhật w = 5 và w = 4 — đọc dp[2] cũ bằng 0",
            note: "Tại `w = 4`, vì duyệt ngược nên `dp[2]` vẫn là `0` (chưa chứa vật 1), cho `dp[4] = 3`. Nếu duyệt xuôi, `dp[2]` đã lên `3` làm `dp[4] = 6` (chọn trùng 2 lần).",
            blocks: [
              {
                type: "array",
                label: "dp[0..5] khi cập nhật ngược w = 5, 4",
                cells: ["0", "0", "0", "0", "3", "3"],
                indices: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
                active: [4, 5],
                pointers: [
                  { idx: 2, text: "đọc cũ = 0" },
                  { idx: 4, text: "ghi = 3" }
                ],
                style: "cells"
              },
              {
                type: "arrow",
                text: "`dp[4] = max(0, dp[2] + 3) = 3` (đảm bảo vật 1 chỉ dùng tối đa 1 lần)"
              }
            ]
          },
          {
            title: "Bước 3: Xong vật 1 rồi xét vật 2 (wt = 3, val = 4) → dp[5] = 7",
            note: "Sau vật 1 có `dp = [0, 0, 3, 3, 3, 3]`. Xét tiếp vật 2 `(wt = 3, val = 4)` duyệt ngược `w = 5 → 3`: `dp[5] = max(3, dp[2] + 4) = 7`.",
            blocks: [
              {
                type: "array",
                label: "dp[0..5] hoàn tất sau 2 vật",
                cells: ["0", "0", "3", "4", "4", "7"],
                indices: ["w=0", "w=1", "w=2", "w=3", "w=4", "w=5"],
                done: [2, 3, 4],
                active: [5],
                pointers: [
                  { idx: 2, text: "dp[2] = 3" },
                  { idx: 5, text: "3 + 4 = 7" }
                ],
                style: "cells"
              },
              {
                type: "arrow",
                text: "`dp[5] = max(3, dp[2] + 4) = 7` (chọn cả hai vật, tổng khối lượng 5)"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// 0/1 Knapsack nén 1D O(N * cap) — duyệt ngược để mỗi vật chọn tối đa 1 lần",
          "long long knapsack_01(const std::vector<int>& wt, const std::vector<int>& val, int cap) {",
          "    std::vector<long long> dp(cap + 1, 0);",
          "    int n = static_cast<int>(wt.size());",
          "    for (int i = 0; i < n; ++i) {",
          "        // Đổi sang duyệt xuôi (w = wt[i]..cap) nếu là Unbounded Knapsack",
          "        for (int w = cap; w >= wt[i]; --w) {",
          "            dp[w] = std::max(dp[w], dp[w - wt[i]] + val[i]);",
          "        }",
          "    }",
          "    return dp[cap];",
          "}"
        ].join("\n")
      }
    },

    {
      id: "qhd-luoi",
      group: "dp",
      title: "Quy hoạch động trên lưới",
      titleEn: "Grid DP",
      complexity: "O(R · C) thời gian, O(R · C) hoặc O(C) bộ nhớ",
      bounds: "R · C <= 10^6 .. 10^7",

      idea: [
        "Mỗi ô `(i, j)` trên lưới chỉ đến được từ ô trên `(i-1, j)` hoặc ô trái `(i, j-1)`.",
        "Công thức chuyển lấy `max`/`min` cho bài tối ưu đường đi hoặc cộng dồn cho bài đếm đường.",
        "Do hàng `i` chỉ phụ thuộc hàng `i - 1`, có thể nén mảng `dp` xuống 1 chiều độ dài `C`."
      ],

      conditions: [
        "Hướng di chuyển không tạo chu trình (chỉ đi xuống, sang phải hoặc chéo xuống phải).",
        "Ô vật cản `'#'` gán `dp[i][j] = 0` (bài đếm đường) hoặc `-INF` (bài tổng lớn nhất).",
        "**Ví dụ:** Lưới `3 × 3` đi từ `(0,0)` tới `(2,2)` có ô `(1,1)` bị chặn: cập nhật từng hàng bỏ qua ô chặn."
      ],

      techniques: [
        {
          label: "Công thức hai hướng trên & trái",
          detail: "Tối ưu tổng: `dp[i][j] = a[i][j] + max(dp[i-1][j], dp[i][j-1])`; đếm đường: `dp[i][j] = (dp[i-1][j] + dp[i][j-1]) % MOD`."
        },
        {
          label: "Tối ưu bộ nhớ 1 chiều O(C)",
          detail: "Duyệt `j` từ trái sang phải: `dp[j]` cũ chính là ô trên `(i-1, j)`, còn `dp[j-1]` mới là ô trái `(i, j-1)`."
        },
        {
          label: "Xử lý vật cản và biên",
          detail: "Đặt giá trị `-INF` tại ô vật cản và kiểm tra ô không tới được trước khi cộng `a[i][j]`."
        }
      ],

      applications: [
        "Tìm đường đi tổng lớn nhất hoặc nhỏ nhất từ góc trên trái đến góc dưới phải.",
        "Đếm số đường đi tránh vật cản trên bảng ô vuông lấy dư theo `10^9 + 7`.",
        "Tìm hình vuông lớn nhất không chứa vật cản (`dp[i][j] = 1 + min(trên, trái, chéo)`)."
      ],

      pitfalls: [
        {
          wrong: "Gán toàn bộ hàng đầu / cột đầu bằng 1 dù có vật cản",
          right: "Gặp vật cản trên biên => mọi ô sau đó bằng 0",
          note: "Một vật cản trên hàng hoặc cột đầu chặn toàn bộ ô phía sau."
        },
        {
          wrong: "Khởi tạo biên bằng 0 khi lưới có số âm",
          right: "Khởi tạo biên bằng -INF cho bài tìm max",
          note: "Viền `0` sẽ bị chọn nhầm thay vì đường đi thực có tổng âm."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Điền bảng Grid DP 3×3 tìm tổng lớn nhất với lưới a = [[2,3,1],[1,#,4],[4,2,1]]",
        steps: [
          {
            title: "Bước 1: Tính hàng 0 và cột 0 (chỉ có một hướng đi)",
            note: "Hàng `0` cộng dồn từ trái sang (`2 → 5 → 6`); cột `0` cộng dồn từ trên xuống (`2 → 3 → 7`). Ô `(1, 1)` là vật cản `#`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] sau khi điền biên",
                cols: ["c = 0", "c = 1", "c = 2"],
                rows: [
                  { label: "r = 0", cells: ["2", "5", "6"] },
                  { label: "r = 1", cells: ["3", "#", "·"] },
                  { label: "r = 2", cells: ["7", "·", "·"] }
                ],
                active: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]]
              },
              {
                type: "arrow",
                text: "Hàng `0`: chỉ từ ô trái; cột `0`: chỉ từ ô trên"
              }
            ]
          },
          {
            title: "Bước 2: Điền hàng 1 — bỏ qua vật cản (1, 1), tính (1, 2)",
            note: "Ô `(1, 1)` bị chặn (`-∞`), nên ô `(1, 2)` chỉ đi tới từ ô trên `(0, 2) = 6`: `dp[1][2] = 6 + 4 = 10`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] sau hàng 1",
                cols: ["c = 0", "c = 1", "c = 2"],
                rows: [
                  { label: "r = 0", cells: ["2", "5", "6"] },
                  { label: "r = 1", cells: ["3", "#", "10"] },
                  { label: "r = 2", cells: ["7", "·", "·"] }
                ],
                done: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]],
                active: [[1, 2]]
              },
              {
                type: "arrow",
                text: "Ô `(1, 1)` là `#` ⇒ `dp[1][2] = dp[0][2] + 4 = 6 + 4 = 10`"
              }
            ]
          },
          {
            title: "Bước 3: Điền hàng 2 — tổng hợp từ trên và trái tại đích (2, 2)",
            note: "Ô `(2, 1)` đi từ trái `(2, 0) = 7` cho `9`. Đích `(2, 2)` chọn `max(trên = 10, trái = 9) + 1 = 11`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[i][j] hoàn tất (tổng tối ưu = 11)",
                cols: ["c = 0", "c = 1", "c = 2"],
                rows: [
                  { label: "r = 0", cells: ["2", "5", "6"] },
                  { label: "r = 1", cells: ["3", "#", "10"] },
                  { label: "r = 2", cells: ["7", "9", "11"] }
                ],
                done: [[0, 0], [0, 1], [0, 2], [1, 2]],
                active: [[2, 1], [2, 2]]
              },
              {
                type: "arrow",
                text: "`dp[2][1] = 7 + 2 = 9`; `dp[2][2] = max(10, 9) + 1 = 11`"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<algorithm>, <string>, <vector>",
        snippet: [
          "// Đường đi tổng lớn nhất từ (0,0) tới (r-1,c-1), g[i][j]=='#' là vật cản (nén 1D)",
          "long long grid_max_sum(const std::vector<std::vector<int>>& a,",
          "                       const std::vector<std::string>& g) {",
          "    const long long NEG_INF = -1000000000000000000LL;",
          "    int r = static_cast<int>(a.size()), c = static_cast<int>(a[0].size());",
          "    std::vector<long long> dp(c, NEG_INF);",
          "    for (int i = 0; i < r; ++i) {",
          "        for (int j = 0; j < c; ++j) {",
          "            if (g[i][j] == '#') { dp[j] = NEG_INF; continue; } // Vật cản",
          "            if (i == 0 && j == 0) { dp[j] = a[0][0]; continue; }",
          "            long long best = (i > 0) ? dp[j] : NEG_INF;        // Từ ô trên",
          "            if (j > 0) best = std::max(best, dp[j - 1]);       // Từ ô trái",
          "            dp[j] = (best == NEG_INF) ? NEG_INF : best + a[i][j];",
          "        }",
          "    }",
          "    return dp[c - 1];",
          "}"
        ].join("\n")
      }
    }
  ]
};

window.DATA_ADV = {
  overview: {
    title: "Đối chiếu dấu hiệu bài toán và mô hình nâng cao",
    columns: ["Dấu hiệu / Bài toán", "Mô hình & Thuật toán", "Độ phức tạp tiêu biểu"],
    rows: [
      ["Đường đi ngắn nhất không trọng số, loang lưới", "BFS (hàng đợi FIFO)", "O(V + E)"],
      ["Đường đi ngắn nhất trọng số không âm (w >= 0)", "Dijkstra (Min-Heap) / 0-1 BFS (deque)", "O((V + E) log V) | O(V + E)"],
      ["Trọng số âm hoặc truy vấn mọi cặp đỉnh", "Bellman-Ford / Floyd-Warshall", "O(V * E) | O(V^3)"],
      ["Đồ thị có hướng không chu trình (phụ thuộc thứ tự)", "Sắp xếp Tô-pô (Kahn) + QHĐ trên DAG", "O(V + E)"],
      ["Nối thông toàn bộ đỉnh với tổng trọng số nhỏ nhất", "Cây khung nhỏ nhất Kruskal + DSU", "O(E log E)"],
      ["Khớp xâu nhanh hoặc trạng thái nhỏ N <= 40 / 20", "Rolling Hash / KMP, Meet-in-the-Middle, QHĐ Bitmask", "O(N) | O(2^(N/2) * N) | O(2^N * N^2)"]
    ]
  },

  groups: [
    { id: "graph", label: "Lý thuyết Đồ thị & Cây" },
    { id: "string-adv", label: "Xâu nâng cao" },
    { id: "dp-search-adv", label: "Tối ưu Tìm kiếm & QHĐ nâng cao" }
  ],

  items: [
    // =========================================================================
    // 1. BIỂU DIỄN ĐỒ THỊ, DFS & BFS
    // =========================================================================
    {
      id: "duyet-do-thi-dfs-bfs",
      group: "graph",
      title: "Biểu diễn đồ thị, DFS & BFS",
      titleEn: "Graph Representation, DFS & BFS",
      complexity: "O(V + E)",
      bounds: "V, E <= 2*10^5 (danh sách kề) | V <= 10^3 (ma trận kề)",
      idea: [
        "Danh sách kề `adj[u]` lưu đỉnh kề của `u` trong bộ nhớ `O(V + E)`, phù hợp đồ thị thưa.",
        "DFS đi sâu hết nhánh rồi quay lui để tìm thành phần liên thông và kiểm tra chu trình.",
        "BFS mở rộng đồng đều theo từng lớp khoảng cách từ nguồn `s`, cho đường đi ngắn nhất không trọng số."
      ],
      conditions: [
        "Mọi đỉnh và cạnh chỉ cần duyệt tối đa một lần nhờ mảng đánh dấu `vis[]` hoặc `dist[]`.",
        "BFS đảm bảo ngắn nhất khi mọi cạnh có trọng số bằng nhau (đồ thị không trọng số hoặc lưới 4/8 hướng)."
      ],
      techniques: [
        {
          label: "Danh sách kề & Lưới ẩn",
          detail: "Dùng `std::vector<std::vector<int>>` cho đồ thị thưa; trên lưới 2D duyệt trực tiếp qua mảng hướng `dx, dy`."
        },
        {
          label: "DFS kiểm tra chu trình",
          detail: "Đồ thị vô hướng phát hiện chu trình khi gặp đỉnh đã thăm khác cha; có hướng dùng 3 màu trắng/xám/đen."
        },
        {
          label: "BFS đa nguồn",
          detail: "Đẩy đồng thời tất cả đỉnh nguồn vào `queue` với `dist = 0` để tìm khoảng cách ngắn nhất tới tập nguồn."
        }
      ],
      applications: [
        "Đếm thành phần liên thông, kiểm tra đồ thị hai phía (tô 2 màu) và phát hiện chu trình.",
        "Tìm số bước ít nhất thoát mê cung, loang trên lưới 2D và bài toán biến đổi trạng thái."
      ],
      pitfalls: [
        {
          wrong: "Đánh dấu `vis[u] = 1` lúc lấy `u` ra khỏi `queue`",
          right: "Đánh dấu ngay khi đẩy `v` vào `queue`",
          note: "Đánh dấu muộn khiến một đỉnh bị đẩy lặp nhiều lần, dễ TLE/MLE."
        },
        {
          wrong: "Quên kiểm tra `v != parent` khi tìm chu trình vô hướng",
          right: "Bỏ qua cạnh quay ngược trực tiếp về cha `p`",
          note: "Cạnh vô hướng hai chiều sẽ bị nhận nhầm thành chu trình độ dài 2."
        }
      ],
      visual: {
        mode: "steps",
        caption: "BFS từ đỉnh 1 trên đồ thị vô hướng 5 đỉnh — loang dần theo từng lớp khoảng cách dist[]",
        steps: [
          {
            title: "Bước 1: Khởi tạo nguồn 1 (lớp 0)",
            note: "Gán `dist[1] = 0`, đẩy `1` vào hàng đợi `q = [1]`; các đỉnh chưa thăm giữ `dist = ∞`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "d=0", state: "active" },
                  { id: "2", x: 245, y: 45, label: "2", sub: "d=∞" },
                  { id: "3", x: 245, y: 165, label: "3", sub: "d=∞" },
                  { id: "4", x: 455, y: 45, label: "4", sub: "d=∞" },
                  { id: "5", x: 455, y: 165, label: "5", sub: "d=∞" }
                ],
                edges: [
                  { from: "1", to: "2" },
                  { from: "1", to: "3" },
                  { from: "2", to: "4" },
                  { from: "3", to: "4" },
                  { from: "3", to: "5" }
                ]
              },
              {
                type: "array",
                label: "Mảng khoảng cách dist[1..5]  |  queue = [1]",
                cells: ["0", "∞", "∞", "∞", "∞"],
                indices: ["1", "2", "3", "4", "5"],
                active: [0],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Lấy 1 khỏi hàng đợi, loang lớp 1 sang 2 và 3",
            note: "Cập nhật `dist[2] = dist[3] = 1` ngay khi đẩy vào hàng đợi; `q = [2, 3]`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "d=0", state: "done" },
                  { id: "2", x: 245, y: 45, label: "2", sub: "d=1", state: "active" },
                  { id: "3", x: 245, y: 165, label: "3", sub: "d=1", state: "active" },
                  { id: "4", x: 455, y: 45, label: "4", sub: "d=∞" },
                  { id: "5", x: 455, y: 165, label: "5", sub: "d=∞" }
                ],
                edges: [
                  { from: "1", to: "2", state: "active" },
                  { from: "1", to: "3", state: "active" },
                  { from: "2", to: "4" },
                  { from: "3", to: "4" },
                  { from: "3", to: "5" }
                ]
              },
              {
                type: "array",
                label: "Mảng khoảng cách dist[1..5]  |  queue = [2, 3]",
                cells: ["0", "1", "1", "∞", "∞"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0],
                active: [1, 2],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Xét 2 rồi 3, loang lớp 2 sang 4 và 5",
            note: "Từ `2` thăm `4` (`dist[4] = 2`); từ `3` bỏ qua `4` đã thăm (nét đứt) và thăm `5` (`dist[5] = 2`).",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "d=0", state: "done" },
                  { id: "2", x: 245, y: 45, label: "2", sub: "d=1", state: "done" },
                  { id: "3", x: 245, y: 165, label: "3", sub: "d=1", state: "done" },
                  { id: "4", x: 455, y: 45, label: "4", sub: "d=2", state: "active" },
                  { id: "5", x: 455, y: 165, label: "5", sub: "d=2", state: "active" }
                ],
                edges: [
                  { from: "1", to: "2" },
                  { from: "1", to: "3" },
                  { from: "2", to: "4", state: "active" },
                  { from: "3", to: "4", state: "dashed" },
                  { from: "3", to: "5", state: "active" }
                ]
              },
              {
                type: "array",
                label: "Hoàn tất dist[1..5]  |  queue = [4, 5]",
                cells: ["0", "1", "1", "2", "2"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0, 1, 2],
                active: [3, 4],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>, <queue>",
        snippet: [
          "// Duyệt sâu DFS từ đỉnh u trên danh sách kề",
          "void dfs(int u, const std::vector<std::vector<int>>& adj, std::vector<int>& vis) {",
          "    vis[u] = 1;",
          "    for (int v : adj[u])",
          "        if (!vis[v]) dfs(v, adj, vis);",
          "}",
          "",
          "// Duyệt rộng BFS tìm đường đi ngắn nhất không trọng số từ s",
          "std::vector<int> bfs(int n, int s, const std::vector<std::vector<int>>& adj) {",
          "    std::vector<int> dist(n + 1, -1);",
          "    std::queue<int> q;",
          "    dist[s] = 0;",
          "    q.push(s);",
          "    while (!q.empty()) {",
          "        int u = q.front(); q.pop();",
          "        for (int v : adj[u])",
          "            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }",
          "    }",
          "    return dist;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // 2. ĐƯỜNG ĐI NGẮN NHẤT TRỌNG SỐ KHÔNG ÂM (DIJKSTRA & 0-1 BFS)
    // =========================================================================
    {
      id: "dijkstra-bfs01",
      group: "graph",
      title: "Đường đi ngắn nhất trọng số không âm",
      titleEn: "Dijkstra & 0-1 BFS",
      complexity: "O((V + E) log V) | 0-1 BFS: O(V + E)",
      bounds: "V, E <= 2*10^5, mọi trọng số cạnh w >= 0",
      idea: [
        "Dijkstra tham lam chọn đỉnh `u` chưa chốt có `dist[u]` nhỏ nhất bằng Min-Heap rồi nới lỏng cạnh kề.",
        "Do `w >= 0`, khoảng cách của đỉnh lấy ra sớm nhất không bao giờ giảm thêm được nữa.",
        "Khi `w ∈ {0, 1}`, thay Min-Heap bằng `std::deque` (0-1 BFS) để giảm độ phức tạp còn `O(V + E)`."
      ],
      conditions: [
        "Mọi cạnh phải có trọng số `w >= 0`; chỉ cần một cạnh âm có thể làm hỏng tính đúng của Dijkstra.",
        "Dùng `long long` cho `dist[]` và `INF = 1e18` khi tổng đường đi vượt giới hạn `int`."
      ],
      techniques: [
        {
          label: "Lazy Deletion trên Min-Heap",
          detail: "Khi cập nhật `dist[v]`, cứ đẩy cặp `{dist[v], v}` mới vào `priority_queue` và bỏ bản ghi cũ bằng `if (d != dist[u]) continue;`."
        },
        {
          label: "0-1 BFS với std::deque",
          detail: "Cạnh trọng số `0` đẩy vào đầu (`push_front`), cạnh trọng số `1` đẩy vào cuối (`push_back`) để giữ hàng đợi đơn điệu."
        },
        {
          label: "Dijkstra mở rộng trạng thái",
          detail: "Lưu `dist[u][k]` khi đường đi có thêm ràng buộc như miễn phí tối đa `k` cạnh hoặc đổi hướng."
        }
      ],
      applications: [
        "Tìm chi phí nhỏ nhất trên mạng giao thông, đồ thị có trọng số dương và bài toán tìm đường tối ưu.",
        "Đếm số đường đi ngắn nhất, tìm đường đi ngắn nhì hoặc lưới chi phí `0/1` bằng `0-1 BFS`."
      ],
      pitfalls: [
        {
          wrong: "Quên `if (d != dist[u]) continue;` sau khi `pq.pop()`",
          right: "Kiểm tra `if (d != dist[u]) continue;` ngay sau `pop`",
          note: "Thiếu lọc đỉnh cũ khiến đỉnh bị duyệt lại nhiều lần, suy biến `O(V*E)`."
        },
        {
          wrong: "Dùng Dijkstra khi đồ thị có cạnh trọng số âm",
          right: "Chuyển sang Bellman-Ford hoặc SPFA khi có `w < 0`",
          note: "Đỉnh đã chốt có thể bị giảm tiếp qua cạnh âm, cho kết quả sai."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Dijkstra từ đỉnh 1 — Min-Heap chọn đỉnh gần nhất và nới lỏng cạnh liên tiếp",
        steps: [
          {
            title: "Bước 1: Chốt đỉnh 1 (d=0), nới lỏng sang 2 và 3",
            note: "Cập nhật `dist[2] = 2`, `dist[3] = 6`; đẩy `(2, 2)` và `(6, 3)` vào Min-Heap.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 75, y: 115, label: "1", sub: "d=0", state: "done" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "d=2", state: "active" },
                  { id: "3", x: 345, y: 162, label: "3", sub: "d=6", state: "active" },
                  { id: "4", x: 480, y: 95, label: "4", sub: "d=∞" }
                ],
                edges: [
                  { from: "1", to: "2", label: "2", state: "active" },
                  { from: "1", to: "3", label: "6", state: "active" },
                  { from: "2", to: "3", label: "1" },
                  { from: "2", to: "4", label: "7" },
                  { from: "3", to: "4", label: "2" }
                ]
              },
              {
                type: "array",
                label: "dist[1..4]  |  Min-Heap = [(2, 2), (6, 3)]",
                cells: ["0", "2", "6", "∞"],
                indices: ["1", "2", "3", "4"],
                done: [0],
                active: [1, 2],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Rút đỉnh 2 (d=2), nới lỏng lại đỉnh 3 và mở đỉnh 4",
            note: "Qua cạnh `(2, 3)` có `2 + 1 = 3 < 6` ⇒ cập nhật `dist[3] = 3` và `dist[4] = 9`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 75, y: 115, label: "1", sub: "d=0", state: "done" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "d=2", state: "done" },
                  { id: "3", x: 345, y: 162, label: "3", sub: "d=3", state: "active" },
                  { id: "4", x: 480, y: 95, label: "4", sub: "d=9", state: "active" }
                ],
                edges: [
                  { from: "1", to: "2", label: "2" },
                  { from: "1", to: "3", label: "6", state: "dashed" },
                  { from: "2", to: "3", label: "1", state: "active" },
                  { from: "2", to: "4", label: "7", state: "active" },
                  { from: "3", to: "4", label: "2" }
                ]
              },
              {
                type: "array",
                label: "dist[1..4]  |  Min-Heap = [(3, 3), (6, 3)*, (9, 4)]",
                cells: ["0", "2", "3", "9"],
                indices: ["1", "2", "3", "4"],
                done: [0, 1],
                active: [2, 3],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Rút đỉnh 3 (d=3), nới lỏng cuối sang đỉnh 4",
            note: "Cập nhật `dist[4] = 3 + 2 = 5 < 9`; bản ghi cũ `(6, 3)` và `(9, 4)` sẽ bị bỏ qua.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 75, y: 115, label: "1", sub: "d=0", state: "done" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "d=2", state: "done" },
                  { id: "3", x: 345, y: 162, label: "3", sub: "d=3", state: "done" },
                  { id: "4", x: 480, y: 95, label: "4", sub: "d=5", state: "active" }
                ],
                edges: [
                  { from: "1", to: "2", label: "2" },
                  { from: "1", to: "3", label: "6", state: "dashed" },
                  { from: "2", to: "3", label: "1" },
                  { from: "2", to: "4", label: "7", state: "dashed" },
                  { from: "3", to: "4", label: "2", state: "active" }
                ]
              },
              {
                type: "array",
                label: "Hoàn tất dist[1..4]  |  bỏ qua (6, 3)* và (9, 4)*",
                cells: ["0", "2", "3", "5"],
                indices: ["1", "2", "3", "4"],
                done: [0, 1, 2],
                active: [3],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>, <queue>, <utility>",
        snippet: [
          "const long long INF = 1e18;",
          "using pii = std::pair<long long, int>;",
          "// Dijkstra với Min-Heap (trọng số cạnh w >= 0)",
          "std::vector<long long> dijkstra(int n, int s,",
          "        const std::vector<std::vector<std::pair<int, int>>>& adj) {",
          "    std::vector<long long> dist(n + 1, INF);",
          "    std::priority_queue<pii, std::vector<pii>, std::greater<pii>> pq;",
          "    dist[s] = 0; pq.push({0, s});",
          "    while (!pq.empty()) {",
          "        long long d = pq.top().first; int u = pq.top().second; pq.pop();",
          "        if (d != dist[u]) continue; // Bỏ bản ghi cũ lỗi thời",
          "        for (const auto& e : adj[u]) {",
          "            if (d + e.second < dist[e.first]) {",
          "                dist[e.first] = d + e.second;",
          "                pq.push({dist[e.first], e.first});",
          "            }",
          "        }",
          "    }",
          "    return dist;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // 3. TRỌNG SỐ ÂM & MỌI CẶP ĐỈNH (BELLMAN-FORD & FLOYD-WARSHALL)
    // =========================================================================
    {
      id: "bellman-ford-floyd",
      group: "graph",
      title: "Trọng số âm & Mọi cặp đỉnh",
      titleEn: "Bellman-Ford & Floyd-Warshall",
      complexity: "Bellman-Ford: O(V*E) | Floyd-Warshall: O(V^3)",
      bounds: "Bellman-Ford: V*E <= 10^7 | Floyd-Warshall: V <= 400",
      idea: [
        "Bellman-Ford nới lỏng toàn bộ cạnh `V - 1` vòng; sau vòng `t` mọi đường tối đa `t` cạnh đều tối ưu.",
        "Nếu vòng thứ `V` vẫn còn cạnh giảm được khoảng cách, đồ thị tồn tại chu trình âm đi được từ nguồn.",
        "Floyd-Warshall dùng QHĐ mở dần tập đỉnh trung gian `1..k` với công thức `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`."
      ],
      conditions: [
        "Cho phép cạnh trọng số âm `w < 0`, nhưng đường đi ngắn nhất chỉ xác định khi không có chu trình âm.",
        "Floyd-Warshall khởi tạo `d[i][i] = 0`, cạnh trực tiếp `d[u][v] = min(d[u][v], w)`, không có cạnh gán `INF`."
      ],
      techniques: [
        {
          label: "Vòng lặp k ngoài cùng (Floyd)",
          detail: "Đặt `for (k = 1..n)` ở ngoài cùng để tại bước `k`, mọi đường qua tập trung gian `{1..k-1}` đã cố định."
        },
        {
          label: "Phát hiện chu trình âm",
          detail: "Bellman-Ford kiểm tra vòng thứ `n`; Floyd-Warshall kiểm tra xem sau khi chạy có tồn tại `d[i][i] < 0` hay không."
        },
        {
          label: "Chặn cập nhật từ INF",
          detail: "Luôn kiểm tra `d[u] < INF` (hoặc `d[i][k] < INF && d[k][j] < INF`) để tránh `INF + (-w)` tạo đường đi ảo."
        }
      ],
      applications: [
        "Trả lời nhiều truy vấn đường đi ngắn nhất giữa mọi cặp đỉnh `(u, v)` trên đồ thị cỡ nhỏ (`V <= 400`).",
        "Phát hiện chu trình âm, chênh lệch tỷ giá (arbitrage) và giải hệ bất phương trình hiệu `x_v - x_u <= w`."
      ],
      pitfalls: [
        {
          wrong: "Đặt vòng lặp `k` bên trong `i, j` trong Floyd-Warshall",
          right: "Đặt vòng `k` ở ngoài cùng: `k -> i -> j`",
          note: "Đảo thứ tự vòng lặp làm bỏ sót đường đi qua nhiều đỉnh trung gian."
        },
        {
          wrong: "Nới lỏng `d[u] + w < d[v]` khi `d[u] == INF` và `w < 0`",
          right: "Chỉ nới lỏng khi `d[u] < INF`",
          note: "`INF + (-w)` nhỏ hơn `INF` tạo khoảng cách ảo từ đỉnh không tới được."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Floyd-Warshall: cập nhật ma trận khoảng cách d[i][j] khi mở đỉnh trung gian k = 2",
        blocks: [
          {
            type: "grid",
            label: "Trước vòng k = 2 (cạnh: 1→2: 3, 2→3: 2, 1→3: 8, 2→4: 4, 3→4: -1)",
            cols: ["1", "2", "3", "4"],
            rows: [
              { label: "1", cells: ["0", "3", "8", "∞"] },
              { label: "2", cells: ["∞", "0", "2", "4"] },
              { label: "3", cells: ["∞", "∞", "0", "-1"] },
              { label: "4", cells: ["∞", "∞", "∞", "0"] }
            ],
            active: [[0, 1], [1, 2], [1, 3]]
          },
          {
            type: "arrow",
            text: "Mở trung gian k = 2: d[1][3] = min(8, 3 + 2) = 5  |  d[1][4] = min(∞, 3 + 4) = 7"
          },
          {
            type: "grid",
            label: "Sau vòng k = 2 (tiếp tục k = 3 sẽ hạ d[1][4] = 5 + (-1) = 4, d[2][4] = 2 + (-1) = 1)",
            cols: ["1", "2", "3", "4"],
            rows: [
              { label: "1", cells: ["0", "3", "5", "7"] },
              { label: "2", cells: ["∞", "0", "2", "4"] },
              { label: "3", cells: ["∞", "∞", "0", "-1"] },
              { label: "4", cells: ["∞", "∞", "∞", "0"] }
            ],
            done: [[0, 2], [0, 3]]
          }
        ]
      },
      code: {
        headers: "<vector>, <algorithm>",
        snippet: [
          "const long long INF = 1e18;",
          "struct Canh { int u, v; long long w; };",
          "// Floyd-Warshall: đỉnh trung gian k luôn ở vòng ngoài cùng",
          "void floyd_warshall(int n, std::vector<std::vector<long long>>& d) {",
          "    for (int k = 1; k <= n; ++k)",
          "        for (int i = 1; i <= n; ++i) if (d[i][k] < INF)",
          "            for (int j = 1; j <= n; ++j)",
          "                if (d[k][j] < INF) d[i][j] = std::min(d[i][j], d[i][k] + d[k][j]);",
          "}",
          "// Bellman-Ford: trả về true nếu có chu trình âm đi được từ s",
          "bool bellman_ford(int n, int s, const std::vector<Canh>& ds, std::vector<long long>& d) {",
          "    d.assign(n + 1, INF); d[s] = 0;",
          "    for (int buoc = 1; buoc <= n; ++buoc)",
          "        for (const auto& e : ds)",
          "            if (d[e.u] < INF && d[e.u] + e.w < d[e.v]) {",
          "                if (buoc == n) return true; // Vòng n còn giảm => chu trình âm",
          "                d[e.v] = d[e.u] + e.w;",
          "            }",
          "    return false;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // 4. SẮP XẾP TÔ-PÔ & QHĐ TRÊN DAG
    // =========================================================================
    {
      id: "topo-dag",
      group: "graph",
      title: "Sắp xếp Tô-pô & QHĐ trên DAG",
      titleEn: "Topological Sort & DP on DAG",
      complexity: "O(V + E)",
      bounds: "V, E <= 2*10^5 (đồ thị có hướng không chu trình — DAG)",
      idea: [
        "Thứ tự tô-pô sắp mọi đỉnh sao cho với mỗi cạnh có hướng `u -> v`, đỉnh `u` luôn đứng trước `v`.",
        "Thuật toán Kahn liên tục bóc đỉnh có bậc vào `in_deg == 0` rồi giảm bậc vào của các đỉnh kề.",
        "Nhờ không có chu trình, có thể quy hoạch động xuôi trực tiếp theo thứ tự tô-pô trong `O(V + E)`."
      ],
      conditions: [
        "Đồ thị có hướng tồn tại thứ tự tô-pô khi và chỉ khi nó là DAG (không có chu trình có hướng).",
        "Nếu số đỉnh thu được trong `topo[]` nhỏ hơn `n`, chắc chắn đồ thị chứa ít nhất một chu trình."
      ],
      techniques: [
        {
          label: "Thuật toán Kahn (BFS bậc vào)",
          detail: "Đưa mọi đỉnh `in_deg[u] == 0` vào `queue`; mỗi lần rút `u` lại giảm `in_deg[v]` và đẩy `v` khi về `0`."
        },
        {
          label: "Thứ tự từ điển nhỏ nhất",
          detail: "Thay `std::queue` bằng Min-Heap `std::priority_queue` trong Kahn để thu thứ tự tô-pô nhỏ nhất theo từ điển."
        },
        {
          label: "QHĐ trên DAG",
          detail: "Duyệt `u` theo `topo[]`, đẩy giá trị sang `v` kề: `dp[v] = max(dp[v], dp[u] + w)` hoặc `ways[v] += ways[u]`."
        }
      ],
      applications: [
        "Xếp lịch công việc có điều kiện tiên quyết, thứ tự biên dịch phụ thuộc và kiểm tra chu trình.",
        "Tìm đường đi dài nhất, đường đi ngắn nhất hoặc đếm số đường đi trên DAG trong thời gian tuyến tính."
      ],
      pitfalls: [
        {
          wrong: "Không kiểm tra `topo.size() < n` sau khi chạy Kahn",
          right: "Kiểm tra `topo.size() == n` để xác nhận đồ thị là DAG",
          note: "Đồ thị có chu trình vẫn kết thúc vòng lặp nhưng thiếu đỉnh."
        },
        {
          wrong: "Quên đẩy mọi đỉnh `in_deg == 0` vào hàng đợi ban đầu",
          right: "Duyệt toàn bộ `1..n` đưa hết các đỉnh nguồn vào `queue`",
          note: "DAG có thể nhiều gốc độc lập; chỉ đẩy đỉnh 1 sẽ sót nhánh."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Thuật toán Kahn trên DAG 5 đỉnh — bóc dần đỉnh bậc vào 0 để dựng mảng topo[]",
        steps: [
          {
            title: "Bước 1: Đưa các đỉnh in_deg = 0 (1, 2) vào hàng đợi, bóc đỉnh 1",
            note: "Bóc `1` vào `topo[]`, xóa cạnh `1→3` làm `in_deg[3]` giảm từ `2` xuống `1`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 90, y: 48, label: "1", sub: "in=0", state: "active" },
                  { id: "2", x: 90, y: 162, label: "2", sub: "in=0" },
                  { id: "3", x: 280, y: 48, label: "3", sub: "in=1" },
                  { id: "4", x: 280, y: 162, label: "4", sub: "in=1" },
                  { id: "5", x: 465, y: 105, label: "5", sub: "in=2" }
                ],
                edges: [
                  { from: "1", to: "3", state: "active" },
                  { from: "2", to: "3" },
                  { from: "2", to: "4" },
                  { from: "3", to: "5" },
                  { from: "4", to: "5" }
                ]
              },
              {
                type: "array",
                label: "Mảng kết quả topo[]  |  queue = [2]",
                cells: ["1", "—", "—", "—", "—"],
                indices: ["0", "1", "2", "3", "4"],
                active: [0],
                muted: [1, 2, 3, 4],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Bóc đỉnh 2, mở khóa đồng thời đỉnh 3 và 4",
            note: "Xóa `2→3` và `2→4` đưa `in_deg[3] = 0`, `in_deg[4] = 0` ⇒ đẩy `3, 4` vào hàng đợi.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 90, y: 48, label: "1", sub: "xong", state: "done" },
                  { id: "2", x: 90, y: 162, label: "2", sub: "in=0", state: "active" },
                  { id: "3", x: 280, y: 48, label: "3", sub: "in=0", state: "active" },
                  { id: "4", x: 280, y: 162, label: "4", sub: "in=0", state: "active" },
                  { id: "5", x: 465, y: 105, label: "5", sub: "in=2" }
                ],
                edges: [
                  { from: "1", to: "3", state: "dashed" },
                  { from: "2", to: "3", state: "active" },
                  { from: "2", to: "4", state: "active" },
                  { from: "3", to: "5" },
                  { from: "4", to: "5" }
                ]
              },
              {
                type: "array",
                label: "Mảng kết quả topo[]  |  queue = [3, 4]",
                cells: ["1", "2", "—", "—", "—"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0],
                active: [1],
                muted: [2, 3, 4],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Bóc 3, 4 rồi 5 — thu đủ 5 đỉnh (không có chu trình)",
            note: "Xóa `3→5` và `4→5` đưa `in_deg[5] = 0`; bóc nốt `5` hoàn tất thứ tự `1, 2, 3, 4, 5`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                directed: true,
                nodes: [
                  { id: "1", x: 90, y: 48, label: "1", sub: "#1", state: "done" },
                  { id: "2", x: 90, y: 162, label: "2", sub: "#2", state: "done" },
                  { id: "3", x: 280, y: 48, label: "3", sub: "#3", state: "done" },
                  { id: "4", x: 280, y: 162, label: "4", sub: "#4", state: "done" },
                  { id: "5", x: 465, y: 105, label: "5", sub: "#5", state: "active" }
                ],
                edges: [
                  { from: "1", to: "3", state: "dashed" },
                  { from: "2", to: "3", state: "dashed" },
                  { from: "2", to: "4", state: "dashed" },
                  { from: "3", to: "5", state: "active" },
                  { from: "4", to: "5", state: "active" }
                ]
              },
              {
                type: "array",
                label: "Thứ tự tô-pô hoàn tất topo[0..4] (|topo| == n ⇒ DAG)",
                cells: ["1", "2", "3", "4", "5"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0, 1, 2, 3],
                active: [4],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>, <queue>",
        snippet: [
          "// Sắp xếp Tô-pô theo Kahn; trả về rỗng nếu đồ thị có chu trình",
          "std::vector<int> sap_xep_topo(int n, const std::vector<std::vector<int>>& adj) {",
          "    std::vector<int> in_deg(n + 1, 0), topo;",
          "    for (int u = 1; u <= n; ++u)",
          "        for (int v : adj[u]) in_deg[v]++;",
          "    std::queue<int> q;",
          "    for (int u = 1; u <= n; ++u)",
          "        if (in_deg[u] == 0) q.push(u);",
          "    while (!q.empty()) {",
          "        int u = q.front(); q.pop();",
          "        topo.push_back(u);",
          "        for (int v : adj[u])",
          "            if (--in_deg[v] == 0) q.push(v);",
          "    }",
          "    if ((int)topo.size() < n) return {}; // Có chu trình",
          "    return topo;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // 5. CÂY KHUNG NHỎ NHẤT (KRUSKAL)
    // =========================================================================
    {
      id: "cay-khung-nho-nhat",
      group: "graph",
      title: "Cây khung nhỏ nhất (Kruskal)",
      titleEn: "Minimum Spanning Tree",
      complexity: "O(E log E)",
      bounds: "V, E <= 2*10^5 (đồ thị vô hướng có trọng số)",
      idea: [
        "Cây khung nhỏ nhất chọn `V - 1` cạnh không chu trình nối đủ `V` đỉnh với tổng trọng số nhỏ nhất.",
        "Kruskal sắp xếp cạnh tăng dần, tham lam lấy cạnh nếu nó nối hai thành phần rời nhau.",
        "Dùng cấu trúc DSU kiểm tra cùng gốc trong gần `O(1)` để loại cạnh gây chu trình."
      ],
      conditions: [
        "Áp dụng cho đồ thị vô hướng có trọng số (cho phép trọng số âm hoặc bằng 0).",
        "Nếu sau khi duyệt hết cạnh mà chọn ít hơn `V - 1` cạnh, đồ thị không liên thông (chỉ thu được rừng khung)."
      ],
      techniques: [
        {
          label: "Sắp xếp cạnh + DSU",
          detail: "Sắp danh sách cạnh tăng dần theo `w`, gọi `tim_goc(u) != tim_goc(v)` để quyết định gộp trong `O(E log E)`."
        },
        {
          label: "Dừng sớm tại V - 1 cạnh",
          detail: "Ngay khi đếm đủ `n - 1` cạnh đã chọn thì kết thúc vòng lặp thay vì duyệt tiếp phần dư."
        },
        {
          label: "Cây khung lớn nhất & Bottleneck",
          detail: "Đảo dấu sắp xếp để lấy cây khung lớn nhất; cạnh cuối cùng thêm vào MST cũng cực tiểu hóa cạnh lớn nhất nối mọi cặp."
        }
      ],
      applications: [
        "Nối mạng cáp, hệ thống đường xá hoặc đường ống với tổng chi phí lắp đặt nhỏ nhất.",
        "Phân cụm thành `k` nhóm (dừng Kruskal khi còn `k` thành phần) và tìm đường đi có cạnh lớn nhất nhỏ nhất."
      ],
      pitfalls: [
        {
          wrong: "Quên kiểm tra đồ thị không liên thông (`dem < n - 1`)",
          right: "Trả về `-1` (hoặc báo vô nghiệm) nếu `dem < n - 1`",
          note: "Đồ thị không liên thông thiếu cạnh nhưng vòng lặp vẫn cộng tổng."
        },
        {
          wrong: "Dùng `int` cho tổng trọng số cây khung",
          right: "Dùng `long long` cho biến tích lũy `tong`",
          note: "`(n - 1) * max_w` dễ vượt quá `2 * 10^9` gây tràn số."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Kruskal trên đồ thị 4 đỉnh — duyệt cạnh tăng dần và dùng DSU loại cạnh tạo chu trình",
        steps: [
          {
            title: "Bước 1: Sắp xếp cạnh tăng dần, chọn (1,2):1 và (2,3):2",
            note: "Hai cạnh nhỏ nhất nối 3 đỉnh rời nhau ⇒ nhận cả hai; DSU gộp thành `{1, 2, 3}` và `{4}`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "g=1", state: "active" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "g=1", state: "active" },
                  { id: "3", x: 355, y: 165, label: "3", sub: "g=1", state: "active" },
                  { id: "4", x: 475, y: 105, label: "4", sub: "g=4" }
                ],
                edges: [
                  { from: "1", to: "2", label: "1", state: "active" },
                  { from: "2", to: "3", label: "2", state: "active" },
                  { from: "1", to: "3", label: "3" },
                  { from: "3", to: "4", label: "4" },
                  { from: "2", to: "4", label: "5" }
                ]
              },
              {
                type: "array",
                label: "Danh sách cạnh đã sắp xếp (đã chọn 2/3 cạnh, tổng = 3)",
                cells: ["(1,2):1", "(2,3):2", "(1,3):3", "(3,4):4", "(2,4):5"],
                active: [0, 1],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Xét cạnh (1,3):3 — cùng gốc DSU nên loại bỏ",
            note: "`tim_goc(1) == tim_goc(3)` ⇒ thêm `(1, 3)` tạo chu trình `1-2-3`, đánh dấu nét đứt và bỏ qua.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "g=1", state: "done" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "g=1", state: "done" },
                  { id: "3", x: 355, y: 165, label: "3", sub: "g=1", state: "done" },
                  { id: "4", x: 475, y: 105, label: "4", sub: "g=4" }
                ],
                edges: [
                  { from: "1", to: "2", label: "1", state: "done" },
                  { from: "2", to: "3", label: "2", state: "done" },
                  { from: "1", to: "3", label: "3 (loại)", state: "dashed" },
                  { from: "3", to: "4", label: "4" },
                  { from: "2", to: "4", label: "5" }
                ]
              },
              {
                type: "array",
                label: "Bỏ qua (1,3):3 do tạo chu trình (vẫn 2/3 cạnh, tổng = 3)",
                cells: ["(1,2):1", "(2,3):2", "(1,3):3", "(3,4):4", "(2,4):5"],
                done: [0, 1],
                muted: [2],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Chọn cạnh (3,4):4 — đủ V - 1 = 3 cạnh, kết thúc",
            note: "`tim_goc(3) != tim_goc(4)` ⇒ nhận `(3, 4)`, đạt đủ `3` cạnh với tổng MST = `1 + 2 + 4 = 7`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 85, y: 105, label: "1", sub: "g=1", state: "done" },
                  { id: "2", x: 205, y: 45, label: "2", sub: "g=1", state: "done" },
                  { id: "3", x: 355, y: 165, label: "3", sub: "g=1", state: "done" },
                  { id: "4", x: 475, y: 105, label: "4", sub: "g=1", state: "active" }
                ],
                edges: [
                  { from: "1", to: "2", label: "1", state: "done" },
                  { from: "2", to: "3", label: "2", state: "done" },
                  { from: "1", to: "3", label: "3", state: "dashed" },
                  { from: "3", to: "4", label: "4", state: "active" },
                  { from: "2", to: "4", label: "5", state: "dashed" }
                ]
              },
              {
                type: "array",
                label: "Hoàn tất MST gồm 3 cạnh: tổng trọng số = 1 + 2 + 4 = 7",
                cells: ["(1,2):1", "(2,3):2", "(1,3):3", "(3,4):4", "(2,4):5"],
                done: [0, 1],
                active: [3],
                muted: [2, 4],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>, <algorithm>",
        snippet: [
          "struct Canh { int u, v, w; };",
          "// Tìm gốc đại diện DSU kèm nén đường đi",
          "int tim_goc(int u, std::vector<int>& cha) {",
          "    return cha[u] == u ? u : cha[u] = tim_goc(cha[u], cha);",
          "}",
          "// Kruskal: trả về tổng trọng số MST (hoặc -1 nếu không liên thông)",
          "long long kruskal(int n, std::vector<Canh> ds) {",
          "    std::sort(ds.begin(), ds.end(), [](const Canh& a, const Canh& b) { return a.w < b.w; });",
          "    std::vector<int> cha(n + 1);",
          "    for (int i = 1; i <= n; ++i) cha[i] = i;",
          "    long long tong = 0; int dem = 0;",
          "    for (const auto& e : ds) {",
          "        int ru = tim_goc(e.u, cha), rv = tim_goc(e.v, cha);",
          "        if (ru != rv) {",
          "            cha[ru] = rv; tong += e.w;",
          "            if (++dem == n - 1) return tong;",
          "        }",
          "    }",
          "    return n <= 1 ? 0 : -1;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // 6. THUẬT TOÁN TRÊN CÂY, EULER TOUR & LCA
    // =========================================================================
    {
      id: "thuat-toan-tren-cay",
      group: "graph",
      title: "Thuật toán trên Cây, Euler Tour & LCA",
      titleEn: "Tree DFS, Euler Tour & LCA",
      complexity: "Tiền xử lý O(V log V) | Truy vấn LCA O(log V)",
      bounds: "V, Q <= 2*10^5 (cây gồm V đỉnh và đúng V - 1 cạnh)",
      idea: [
        "Cây `V` đỉnh có đúng `V - 1` cạnh không chu trình, mọi cặp đỉnh có duy nhất một đường đi đơn.",
        "Euler Tour ghi thời điểm vào/ra `[tin[u]..tout[u]]`, biến mỗi cây con thành một đoạn mảng liên tiếp.",
        "Nhảy nhị phân lưu tổ tiên bậc `2^k` trong `up[u][k]` giúp tìm tổ tiên chung gần nhất `LCA(u, v)` trong `O(log V)`."
      ],
      conditions: [
        "Chọn một đỉnh gốc cố định (thường là đỉnh `1`) và gọi `dfs_euler_lca(1, 1, adj)` để dựng đủ `tin, tout, depth, up`.",
        "Chọn `LOG` sao cho `2^LOG >= V` (ví dụ `V <= 10^5` dùng `LOG = 17`, `V <= 2*10^5` dùng `LOG = 18`)."
      ],
      techniques: [
        {
          label: "Đường kính cây (2 lần DFS/BFS)",
          detail: "Tìm đỉnh `A` xa nhất từ một đỉnh bất kỳ, rồi tìm đỉnh `B` xa nhất từ `A`; đoạn `A-B` chính là đường kính cây."
        },
        {
          label: "Euler Tour trải cây con",
          detail: "Mọi đỉnh thuộc cây con gốc `u` nằm trọn trong `[tin[u]..tout[u]]`, cho phép cập nhật/truy vấn cây con bằng Fenwick hoặc Segment Tree."
        },
        {
          label: "Nhảy nhị phân tìm LCA",
          detail: "Nâng đỉnh sâu hơn lên cùng độ sâu, rồi cùng nhảy từ `k = LOG` về `0` khi `up[u][k] != up[v][k]` để dừng ngay dưới LCA."
        }
      ],
      applications: [
        "Tính khoảng cách trên cây `dist(u, v) = depth[u] + depth[v] - 2 * depth[lca(u, v)]` trong `O(log V)`.",
        "Kiểm tra `u` là tổ tiên của `v` trong `O(1)` qua `tin[u] <= tin[v] && tout[v] <= tout[u]` và truy vấn tổng cây con."
      ],
      pitfalls: [
        {
          wrong: "Quên kiểm tra `if (u == v) return u;` sau khi cân bằng độ sâu",
          right: "Trả ngay `u` nếu hai đỉnh đã trùng nhau sau bước cân bằng",
          note: "Thiếu dòng này sẽ trả về cha `up[u][0]` thay vì chính `u`."
        },
        {
          wrong: "Khởi tạo `LOG` quá nhỏ so với chiều cao tối đa của cây",
          right: "Đảm bảo `1 << LOG >= n` (thường dùng `LOG = 17..18`)",
          note: "Trên cây suy biến thành đường thẳng, nhảy thiếu bậc cho sai LCA."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Euler Tour trải cây 5 đỉnh (gốc 1) thành đoạn liên tiếp [tin[u]..tout[u]]",
        steps: [
          {
            title: "Bước 1: DFS đi xuống nhánh trái 1 → 2 → 4 → 5",
            note: "Mỗi khi lần đầu thăm đỉnh `u`, tăng `timer` và gán `tin[u]`, đặt `u` vào mảng phẳng `tour[]`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 280, y: 38, label: "1", sub: "tin=1", state: "active" },
                  { id: "2", x: 170, y: 102, label: "2", sub: "tin=2", state: "active" },
                  { id: "3", x: 390, y: 102, label: "3", sub: "chưa" },
                  { id: "4", x: 80, y: 166, label: "4", sub: "[3..3]", state: "done" },
                  { id: "5", x: 260, y: 166, label: "5", sub: "[4..4]", state: "done" }
                ],
                edges: [
                  { from: "1", to: "2", state: "active" },
                  { from: "1", to: "3" },
                  { from: "2", to: "4", state: "active" },
                  { from: "2", to: "5", state: "active" }
                ]
              },
              {
                type: "arrow",
                text: "Thứ tự vào DFS: 1 (t=1) → 2 (t=2) → 4 (t=3) → 5 (t=4)"
              },
              {
                type: "array",
                label: "Mảng phẳng tour[1..5]",
                cells: ["1", "2", "4", "5", "—"],
                indices: ["1", "2", "3", "4", "5"],
                active: [0, 1],
                done: [2, 3],
                muted: [4],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Chốt tout[2] = 4, thăm nhánh phải 3 và chốt tout[1] = 5",
            note: "Khi rời một đỉnh `u`, gán `tout[u] = timer` hiện tại mà không tăng `timer`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 280, y: 38, label: "1", sub: "[1..5]", state: "done" },
                  { id: "2", x: 170, y: 102, label: "2", sub: "[2..4]", state: "done" },
                  { id: "3", x: 390, y: 102, label: "3", sub: "[5..5]", state: "active" },
                  { id: "4", x: 80, y: 166, label: "4", sub: "[3..3]", state: "done" },
                  { id: "5", x: 260, y: 166, label: "5", sub: "[4..4]", state: "done" }
                ],
                edges: [
                  { from: "1", to: "2" },
                  { from: "1", to: "3", state: "active" },
                  { from: "2", to: "4" },
                  { from: "2", to: "5" }
                ]
              },
              {
                type: "arrow",
                text: "Thăm đỉnh 3 (t=5) ⇒ tout[3] = 5, tout[1] = 5"
              },
              {
                type: "array",
                label: "Mảng phẳng tour[1..5] hoàn chỉnh",
                cells: ["1", "2", "4", "5", "3"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0, 1, 2, 3],
                active: [4],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Ánh xạ cây con gốc 2 thành đoạn liên tiếp [2..4]",
            note: "Mọi đỉnh thuộc cây con gốc `2` (`{2, 4, 5}`) nằm gọn trong `[tin[2]..tout[2]] = [2..4]`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "1", x: 280, y: 38, label: "1", sub: "[1..5]", state: "muted" },
                  { id: "2", x: 170, y: 102, label: "2", sub: "[2..4]", state: "active" },
                  { id: "3", x: 390, y: 102, label: "3", sub: "[5..5]", state: "muted" },
                  { id: "4", x: 80, y: 166, label: "4", sub: "[3..3]", state: "active" },
                  { id: "5", x: 260, y: 166, label: "5", sub: "[4..4]", state: "active" }
                ],
                edges: [
                  { from: "1", to: "2", state: "dashed" },
                  { from: "1", to: "3", state: "dashed" },
                  { from: "2", to: "4", state: "active" },
                  { from: "2", to: "5", state: "active" }
                ]
              },
              {
                type: "arrow",
                text: "Cây con gốc 2  ⇔  đoạn tour[tin[2]..tout[2]] = tour[2..4]"
              },
              {
                type: "array",
                label: "Truy vấn cây con quy về truy vấn đoạn [2..4]",
                cells: ["1", "2", "4", "5", "3"],
                indices: ["1", "2", "3", "4", "5"],
                active: [1, 2, 3],
                muted: [0, 4],
                pointers: [{ idx: 1, text: "tin[2]" }, { idx: 3, text: "tout[2]" }],
                style: "cells"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<vector>, <algorithm>",
        snippet: [
          "const int MAXN = 100005, LOG = 17;",
          "int tin[MAXN], tout[MAXN], depth[MAXN], up[MAXN][LOG + 1], timer_dfs = 0;",
          "// DFS sinh Euler Tour [tin..tout] và bảng nhảy nhị phân up[u][k]",
          "void dfs_euler_lca(int u, int p, const std::vector<std::vector<int>>& adj) {",
          "    tin[u] = ++timer_dfs; up[u][0] = p;",
          "    for (int k = 1; k <= LOG; ++k) up[u][k] = up[up[u][k - 1]][k - 1];",
          "    for (int v : adj[u])",
          "        if (v != p) { depth[v] = depth[u] + 1; dfs_euler_lca(v, u, adj); }",
          "    tout[u] = timer_dfs;",
          "}",
          "// Tìm tổ tiên chung gần nhất LCA(u, v) trong O(log N)",
          "int tim_lca(int u, int v) {",
          "    if (depth[u] < depth[v]) std::swap(u, v);",
          "    int diff = depth[u] - depth[v];",
          "    for (int k = LOG; k >= 0; --k) if ((diff >> k) & 1) u = up[u][k];",
          "    if (u == v) return u;",
          "    for (int k = LOG; k >= 0; --k)",
          "        if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }",
          "    return up[u][0];",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // NHÓM: XÂU NÂNG CAO (string-adv)
    // =========================================================================
    {
      id: "rolling-hash",
      group: "string-adv",
      title: "Băm xâu",
      titleEn: "Rolling Hash",
      complexity: "O(N) tiền xử lý, O(1) truy vấn",
      bounds: "N <= 10^6",

      idea: [
        "Biểu diễn xâu như số hệ cơ số `BASE` theo modulo `MOD` để so sánh xâu con bằng số nguyên.",
        "Tiền xử lý `h[i]` và `pw[i]` trong `O(N)` để lấy mã băm đoạn `[l..r]` trong `O(1)`.",
        "Công thức `h[r] - h[l - 1] * pw[r - l + 1] mod MOD`; dùng hai `MOD` để giảm đụng độ."
      ],

      conditions: [
        "Chọn `BASE` lớn hơn kích thước bảng chữ cái (ví dụ `311`) và `MOD` nguyên tố lớn (ví dụ `10^9 + 7`).",
        "**Ví dụ:** Với `s = \"abac\"`, mã băm đoạn `[2..4]` (`\"bac\"`) tính ngay trong `O(1)` từ `h[4]` và `h[1]`."
      ],

      techniques: [
        {
          label: "Mảng băm tiền tố và lũy thừa",
          detail: "Xây dựng `h[i] = (h[i - 1] * BASE + s[i - 1]) % MOD` và `pw[i] = (pw[i - 1] * BASE) % MOD` (1-indexed)."
        },
        {
          label: "Băm kép (Double Hash)",
          detail: "Tính song song theo hai modulo độc lập (`10^9 + 7` và `10^9 + 9`) để giảm mạnh xác suất va chạm."
        },
        {
          label: "Kết hợp tìm kiếm nhị phân",
          detail: "Tìm tiền tố chung dài nhất (`LCP`) của hai xâu con hoặc so sánh từ điển trong `O(log N)`."
        }
      ],

      applications: [
        "Tìm mẫu trong văn bản hoặc đếm số xâu con phân biệt bằng sắp xếp mã băm.",
        "Kiểm tra xâu con đối xứng trong `O(1)` bằng cách băm thêm xâu đảo ngược.",
        "Tìm xâu con chung dài nhất của nhiều xâu kết hợp tìm kiếm nhị phân theo độ dài."
      ],

      pitfalls: [
        {
          wrong: "long long res = (h[r] - h[l - 1] * pw[len]) % MOD;",
          right: "long long res = (h[r] - h[l - 1] * pw[len] % MOD + MOD) % MOD;",
          note: "Phép trừ modulo có thể âm, cần cộng `MOD` trước khi lấy dư."
        },
        {
          wrong: "Chỉ dùng một modulo duy nhất với tập xâu con lớn",
          right: "Ghép cặp hai modulo nguyên tố lớn khác nhau (Double Hash)",
          note: "Một modulo dễ đụng độ theo nghịch lý ngày sinh hoặc dữ liệu đối kháng."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Lấy mã băm đoạn [2..4] = \"bac\" trong O(1) từ mảng băm tiền tố (a=1, b=2, c=3, BASE = 31)",
        blocks: [
          {
            type: "array",
            label: "Xâu s[1..4] (đoạn cần lấy mã băm [2..4])",
            cells: ["a", "b", "a", "c"],
            indices: ["1", "2", "3", "4"],
            active: [1, 2, 3],
            pointers: [
              { idx: 1, text: "l = 2" },
              { idx: 3, text: "r = 4" }
            ],
            style: "cells"
          },
          {
            type: "arrow",
            text: "lay_hash(2, 4) = (h[4] - h[1] · pw[3] % MOD + MOD) % MOD = 31747 - 1 · 29791 = 1956"
          },
          {
            type: "array",
            label: "Mảng băm tiền tố h[0..4] (với pw[3] = 31³ = 29791)",
            cells: ["0", "1", "33", "1024", "31747"],
            indices: ["h[0]", "h[1]", "h[2]", "h[3]", "h[4]"],
            active: [1, 4],
            done: [2, 3],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<string>, <vector>",
        snippet: [
          "// Rolling Hash 1-indexed: xây mảng băm O(N), truy vấn đoạn [l..r] O(1)",
          "const long long BASE = 311;",
          "const long long MOD = 1000000007LL;",
          "",
          "void dung_hash(const std::string& s, std::vector<long long>& h, std::vector<long long>& pw) {",
          "    int n = static_cast<int>(s.size());",
          "    h.assign(n + 1, 0);",
          "    pw.assign(n + 1, 1);",
          "    for (int i = 1; i <= n; ++i) {",
          "        h[i] = (h[i - 1] * BASE + static_cast<unsigned char>(s[i - 1])) % MOD;",
          "        pw[i] = (pw[i - 1] * BASE) % MOD;",
          "    }",
          "}",
          "",
          "long long lay_hash(const std::vector<long long>& h, const std::vector<long long>& pw, int l, int r) {",
          "    // Cộng MOD để đảm bảo kết quả không âm sau phép trừ modulo",
          "    long long res = (h[r] - h[l - 1] * pw[r - l + 1] % MOD + MOD) % MOD;",
          "    return res;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "kmp-prefix",
      group: "string-adv",
      title: "Hàm tiền tố KMP",
      titleEn: "Prefix Function & KMP",
      complexity: "O(N + M)",
      bounds: "N, M <= 10^6",

      idea: [
        "`pi[i]` là độ dài tiền tố thực sự dài nhất cũng là hậu tố của `s[0..i]`.",
        "Khi ký tự mới không khớp, chỉ nhảy lùi `j = pi[j - 1]` thay vì kiểm tra lại từ đầu.",
        "Mỗi bước `j` tăng tối đa `1` và không âm nên tổng thời gian khấu hao là `O(N + M)`."
      ],

      conditions: [
        "Cần khớp mẫu chính xác tuyệt đối không có rủi ro đụng độ băm với thời gian tuyến tính `O(N + M)`.",
        "**Ví dụ:** Trên `s = \"ababa\"`, mảng hàm tiền tố là `pi = [0, 0, 1, 2, 3]` (khớp `\"aba\"` ở đầu và cuối)."
      ],

      techniques: [
        {
          label: "Tìm mẫu qua ký tự ngăn cách",
          detail: "Tính `pi` cho xâu ghép `p + '#' + t` (với `'#'` ngoài bảng chữ cái); vị trí có `pi[i] == |p|` là một lần khớp."
        },
        {
          label: "Tìm chu kỳ nhỏ nhất của xâu",
          detail: "Đặt `k = n - pi[n - 1]`; nếu `n % k == 0` thì xâu là bản lặp của tiền tố độ dài `k`."
        },
        {
          label: "Đếm tần suất mọi tiền tố",
          detail: "Duyệt ngược `i` từ `n - 1` về `1` và cộng dồn `cnt[pi[i - 1]] += cnt[i]` trong `O(N)`."
        }
      ],

      applications: [
        "Tìm tất cả vị trí xuất hiện của xâu mẫu `P` trong văn bản `T` trong `O(|P| + |T|)`.",
        "Tìm chu kỳ lặp ngắn nhất hoặc nén xâu thành dạng lặp `k` lần.",
        "Xây dựng KMP Automaton phục vụ quy hoạch động đếm xâu không chứa mẫu cấm."
      ],

      pitfalls: [
        {
          wrong: "while (s[i] != s[j]) j = pi[j - 1];",
          right: "while (j > 0 && s[i] != s[j]) j = pi[j - 1];",
          note: "Thiếu điều kiện `j > 0` gây truy cập `pi[-1]` ngoài mảng."
        },
        {
          wrong: "Dùng ký tự ngăn cách có thể xuất hiện trong P hoặc T",
          right: "Chọn ký tự ngăn cách không thuộc bảng chữ cái của P và T",
          note: "Ký tự trùng lặp làm `pi[i]` vượt quá độ dài mẫu `|P|`."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Tính mảng hàm tiền tố pi[] trên xâu s = \"ababa\"",
        steps: [
          {
            title: "Bước 1: Khởi tạo pi[0] = 0 và xét i = 1 ('b')",
            note: "Tại `i = 0`, tiền tố thực sự rỗng nên `pi[0] = 0`. Tại `i = 1`, `s[1] = 'b' ≠ s[0] = 'a'` nên `pi[1] = 0`.",
            blocks: [
              {
                type: "array",
                label: "Xâu s[0..4]",
                cells: ["a", "b", "a", "b", "a"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0],
                active: [1],
                pointers: [
                  { idx: 0, text: "j = 0" },
                  { idx: 1, text: "i = 1" }
                ],
                style: "cells"
              },
              {
                type: "arrow",
                text: "s[1] ('b') ≠ s[0] ('a') và j = 0  ⇒  pi[1] = 0"
              },
              {
                type: "array",
                label: "Mảng hàm tiền tố pi[0..4]",
                cells: ["0", "0", "·", "·", "·"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0],
                active: [1],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 2: Mở rộng khớp liên tiếp tại i = 2 ('a') và i = 3 ('b')",
            note: "Tại `i = 2`, `s[2] == s[0]` cho `pi[2] = 1`. Tại `i = 3`, `s[3] == s[1]` cho `pi[3] = 2` (khớp `\"ab\"`).",
            blocks: [
              {
                type: "array",
                label: "Xâu s[0..4]",
                cells: ["a", "b", "a", "b", "a"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0, 1],
                active: [2, 3],
                pointers: [
                  { idx: 1, text: "j = 1 → 2" },
                  { idx: 3, text: "i = 3" }
                ],
                style: "cells"
              },
              {
                type: "arrow",
                text: "s[2] == s[0] (pi[2] = 1);  s[3] == s[1] (pi[3] = 2)"
              },
              {
                type: "array",
                label: "Mảng hàm tiền tố pi[0..4]",
                cells: ["0", "0", "1", "2", "·"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0, 1],
                active: [2, 3],
                style: "cells"
              }
            ]
          },
          {
            title: "Bước 3: Hoàn tất tại i = 4 ('a') — khớp tiền tố \"aba\"",
            note: "Với `j = pi[3] = 2`, `s[4] = 'a' == s[2] = 'a'` nên tăng `j = 3`, thu được `pi[4] = 3`.",
            blocks: [
              {
                type: "array",
                label: "Xâu s[0..4]",
                cells: ["a", "b", "a", "b", "a"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0, 1, 2],
                active: [4],
                pointers: [
                  { idx: 2, text: "j = 2" },
                  { idx: 4, text: "i = 4" }
                ],
                style: "cells"
              },
              {
                type: "arrow",
                text: "s[4] ('a') == s[2] ('a')  ⇒  pi[4] = j + 1 = 3 (\"aba\")"
              },
              {
                type: "array",
                label: "Mảng hàm tiền tố hoàn tất pi[0..4]",
                cells: ["0", "0", "1", "2", "3"],
                indices: ["0", "1", "2", "3", "4"],
                done: [0, 1, 2, 3],
                active: [4],
                style: "cells"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<string>, <vector>",
        snippet: [
          "// Tính mảng hàm tiền tố pi[i] của xâu s trong thời gian O(N)",
          "std::vector<int> ham_tien_to(const std::string& s) {",
          "    int n = static_cast<int>(s.size());",
          "    std::vector<int> pi(n, 0);",
          "    for (int i = 1; i < n; ++i) {",
          "        int j = pi[i - 1];",
          "        // Nhảy lùi theo pi[j - 1] tới khi khớp ký tự s[i] hoặc j == 0",
          "        while (j > 0 && s[i] != s[j]) {",
          "            j = pi[j - 1];",
          "        }",
          "        if (s[i] == s[j]) {",
          "            ++j;",
          "        }",
          "        pi[i] = j;",
          "    }",
          "    return pi;",
          "}"
        ].join("\n")
      }
    },

    // =========================================================================
    // NHÓM: TỐI ƯU TÌM KIẾM & QHĐ NÂNG CAO (dp-search-adv)
    // =========================================================================
    {
      id: "meet-in-the-middle",
      group: "dp-search-adv",
      title: "Chia đôi tập tìm kiếm",
      titleEn: "Meet-in-the-Middle",
      complexity: "O(2^(N/2) · N)",
      bounds: "N <= 40",

      idea: [
        "Tách tập kích thước `N <= 40` thành hai nửa `<= 20` để tránh duyệt trực tiếp `2^40` trạng thái.",
        "Sinh toàn bộ `2^(N/2)` kết quả cho mỗi nửa độc lập (tối đa khoảng `10^6` phần tử).",
        "Sắp xếp nửa phải rồi ghép với từng phần tử nửa trái bằng `std::upper_bound` hoặc hai con trỏ."
      ],

      conditions: [
        "Kích thước tập ở mức trung bình (`25 <= N <= 40`) và trọng số quá lớn để quy hoạch động theo tổng.",
        "Kết quả tổng hợp tách được từ đóng góp độc lập của hai nửa (ví dụ `sum(A) + sum(B) <= limit`)."
      ],

      techniques: [
        {
          label: "Sinh tập con hai nửa",
          detail: "Chia dãy tại `mid = n / 2` rồi sinh lần lượt `2^mid` và `2^(n - mid)` tổng con vào hai mảng."
        },
        {
          label: "Ghép bằng std::upper_bound",
          detail: "Sắp xếp mảng nửa phải; với mỗi `x <= limit` bên trái, lấy phần tử lớn nhất `<= limit - x` trong `O(N)`."
        },
        {
          label: "Ghép bằng hai con trỏ",
          detail: "Khi sắp cả hai mảng tăng dần, dịch đồng thời hai đầu để ghép tối ưu hoặc đếm cặp trong `O(2^(N/2))`."
        }
      ],

      applications: [
        "Tìm tổng tập con lớn nhất không vượt quá `S` với `N <= 40`, `a[i], S <= 10^15`.",
        "Đếm số tập con có tổng đúng bằng `S` bằng `std::equal_range` trên mảng nửa phải.",
        "Giải bài toán cái túi 0/1 khi `N <= 40` nhưng sức chứa `W <= 10^9` bằng lọc trạng thái bị trội."
      ],

      pitfalls: [
        {
          wrong: "Không kiểm tra x > limit trước khi tìm limit - x",
          right: "if (x > limit) continue;",
          note: "Khi `x > limit`, hiệu `limit - x` âm gây ghép sai phần tử."
        },
        {
          wrong: "Lưu tổng tập con bằng mảng kiểu int",
          right: "Dùng std::vector<long long> cho cả hai nửa",
          note: "Tổng `20` phần tử cỡ `10^9` vượt quá giới hạn kiểu `int`."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Tìm tổng tập con lớn nhất <= 12 trên dãy a = [4, 5, 2, 7] bằng Meet-in-the-Middle",
        blocks: [
          {
            type: "array",
            label: "Nửa trái A = [4, 5] ⇒ 2² tổng con L[]",
            cells: ["0", "4", "5", "9"],
            indices: ["∅", "{4}", "{5}", "{4,5}"],
            active: [2],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Sinh 2^(n/2) tổng mỗi nửa; với x = 5, upper_bound(R, 12 - 5) chọn 7  ⇒  5 + 7 = 12"
          },
          {
            type: "array",
            label: "Nửa phải B = [2, 7] ⇒ 2² tổng con R[] (đã sắp tăng dần)",
            cells: ["0", "2", "7", "9"],
            indices: ["∅", "{2}", "{7}", "{2,7}"],
            done: [0, 1],
            active: [2],
            pointers: [{ idx: 2, text: "<= 7" }],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Sinh 2^(r-l) tổng tập con của a[l..r-1] và ghép hai nửa O(2^(N/2) * N)",
          "void sinh_tong(const std::vector<long long>& a, int l, int r, std::vector<long long>& res) {",
          "    res.assign(1, 0);",
          "    for (int i = l; i < r; ++i)",
          "        for (int j = 0, sz = static_cast<int>(res.size()); j < sz; ++j) res.push_back(res[j] + a[i]);",
          "}",
          "long long tong_lon_nhat_khong_vuot(const std::vector<long long>& a, long long limit) {",
          "    int n = static_cast<int>(a.size()), mid = n / 2;",
          "    std::vector<long long> left, right;",
          "    sinh_tong(a, 0, mid, left);",
          "    sinh_tong(a, mid, n, right);",
          "    std::sort(right.begin(), right.end());",
          "    long long ans = 0;",
          "    for (long long x : left) {",
          "        if (x > limit) continue; // Bỏ qua tổng nửa trái đã vượt ngưỡng",
          "        auto it = std::upper_bound(right.begin(), right.end(), limit - x);",
          "        if (it != right.begin()) ans = std::max(ans, x + *(--it));",
          "    }",
          "    return ans;",
          "}"
        ].join("\n")
      }
    },

    {
      id: "qhd-doan",
      group: "dp-search-adv",
      title: "Quy hoạch động trên đoạn",
      titleEn: "Interval DP",
      complexity: "O(N^3)",
      bounds: "N <= 300 .. 500",

      idea: [
        "`dp[l][r]` lưu kết quả tối ưu cho bài toán con trên đoạn liên tiếp `[l..r]`.",
        "Tính bảng tăng dần theo độ dài đoạn `len = 2..n` để mọi đoạn con nhỏ hơn đã có sẵn.",
        "Thử từng điểm chia `k ∈ [l..r - 1]` để ghép hai đoạn độc lập `[l..k]` và `[k + 1..r]`."
      ],

      conditions: [
        "Thao tác gộp, tách hoặc xử lý biên chỉ tác động lên các đoạn con liên tiếp có cấu trúc con tối ưu.",
        "**Ví dụ:** Gộp các đống sỏi `a = [3, 2, 4]` tốn chi phí bằng tổng đoạn: gộp `(3, 2)` trước tốn `5 + 9 = 14`."
      ],

      techniques: [
        {
          label: "Thứ tự duyệt theo độ dài len",
          detail: "Lặp `len = 2..n`, sau đó `l = 0..n - len` với `r = l + len - 1`, cuối cùng thử mọi điểm chia `k ∈ [l..r - 1]`."
        },
        {
          label: "Mảng tổng tiền tố tính chi phí O(1)",
          detail: "Dùng `pref[r + 1] - pref[l]` để lấy nhanh tổng đoạn `[l..r]` mà không tăng độ phức tạp."
        },
        {
          label: "Mở rộng cho dãy vòng tròn",
          detail: "Nhân đôi mảng thành độ dài `2N`, giải `dp` trên mảng mới rồi lấy tối ưu trên mọi đoạn dài `N`."
        }
      ],

      applications: [
        "Bài toán gộp đống sỏi kề nhau hoặc nhân chuỗi ma trận tốn ít phép tính nhất.",
        "Tìm xâu con đối xứng dài nhất hoặc số ký tự tối thiểu cần chèn để tạo xâu đối xứng.",
        "Chia đa giác lồi thành các tam giác có tổng chi phí nhỏ nhất."
      ],

      pitfalls: [
        {
          wrong: "Duyệt l tăng dần từ 0 đến n - 1 rồi r từ l + 1 đến n - 1",
          right: "Duyệt tăng dần theo độ dài len = 2..n (hoặc l giảm dần)",
          note: "Duyệt `l` tăng khiến `dp[k + 1][r]` chưa được tính trước đó."
        },
        {
          wrong: "Khởi tạo toàn bộ bảng dp bằng 0 cho bài tìm chi phí nhỏ nhất",
          right: "Gán dp[i][i] = 0, còn lại khởi tạo INF trước khi cập nhật",
          note: "Giá trị `0` mặc định làm phép `std::min` luôn giữ nguyên `0`."
        }
      ],

      visual: {
        mode: "steps",
        caption: "Điền đường chéo bảng Interval DP gộp đoạn a = [3, 2, 4] với chi phí nhỏ nhất",
        steps: [
          {
            title: "Bước 1: len = 1 — Khởi tạo đường chéo chính dp[i][i] = 0",
            note: "Đoạn chỉ gồm `1` phần tử không cần gộp nên chi phí bằng `0` tại `(0,0)`, `(1,1)`, `(2,2)`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[l][r] sau khi điền len = 1",
                cols: ["r = 0", "r = 1", "r = 2"],
                rows: [
                  { label: "l = 0", cells: ["0", "·", "·"] },
                  { label: "l = 1", cells: ["-", "0", "·"] },
                  { label: "l = 2", cells: ["-", "-", "0"] }
                ],
                active: [[0, 0], [1, 1], [2, 2]]
              },
              {
                type: "arrow",
                text: "Cơ sở: dp[0][0] = dp[1][1] = dp[2][2] = 0"
              }
            ]
          },
          {
            title: "Bước 2: len = 2 — Điền đường chéo thứ hai dp[0][1] và dp[1][2]",
            note: "Mỗi đoạn dài `2` chỉ có `1` cách chia: `dp[0][1] = 3 + 2 = 5` và `dp[1][2] = 2 + 4 = 6`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[l][r] sau khi điền len = 2",
                cols: ["r = 0", "r = 1", "r = 2"],
                rows: [
                  { label: "l = 0", cells: ["0", "5", "·"] },
                  { label: "l = 1", cells: ["-", "0", "6"] },
                  { label: "l = 2", cells: ["-", "-", "0"] }
                ],
                done: [[0, 0], [1, 1], [2, 2]],
                active: [[0, 1], [1, 2]]
              },
              {
                type: "arrow",
                text: "dp[0][1] = 0 + 0 + (3 + 2) = 5;  dp[1][2] = 0 + 0 + (2 + 4) = 6"
              }
            ]
          },
          {
            title: "Bước 3: len = 3 — Thử điểm chia k = 0 và k = 1 cho dp[0][2]",
            note: "Tổng đoạn là `9`; chọn `k = 1` cho `dp[0][1] + dp[2][2] + 9 = 14` nhỏ hơn `k = 0` (`15`).",
            blocks: [
              {
                type: "grid",
                label: "Bảng dp[l][r] hoàn tất (kết quả dp[0][2] = 14)",
                cols: ["r = 0", "r = 1", "r = 2"],
                rows: [
                  { label: "l = 0", cells: ["0", "5", "14"] },
                  { label: "l = 1", cells: ["-", "0", "6"] },
                  { label: "l = 2", cells: ["-", "-", "0"] }
                ],
                done: [[0, 0], [1, 1], [2, 2], [0, 1], [1, 2]],
                active: [[0, 2]]
              },
              {
                type: "arrow",
                text: "dp[0][2] = min(dp[0][0] + dp[1][2], dp[0][1] + dp[2][2]) + 9 = min(6, 5) + 9 = 14"
              }
            ]
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Gộp đoạn kề nhau chi phí nhỏ nhất trong O(N^3) bằng QHĐ trên đoạn",
          "long long gop_doan_min(const std::vector<long long>& a) {",
          "    const long long INF = 1000000000000000000LL;",
          "    int n = static_cast<int>(a.size());",
          "    if (n <= 1) return 0;",
          "    std::vector<long long> pref(n + 1, 0);",
          "    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];",
          "    std::vector<std::vector<long long>> dp(n, std::vector<long long>(n, 0));",
          "    for (int len = 2; len <= n; ++len) {",
          "        for (int l = 0; l + len - 1 < n; ++l) {",
          "            int r = l + len - 1;",
          "            long long cost = pref[r + 1] - pref[l]; // Chi phí gộp toàn đoạn [l..r]",
          "            dp[l][r] = INF;",
          "            for (int k = l; k < r; ++k) {",
          "                dp[l][r] = std::min(dp[l][r], dp[l][k] + dp[k + 1][r] + cost);",
          "            }",
          "        }",
          "    }",
          "    return dp[0][n - 1];",
          "}"
        ].join("\n")
      }
    },

    {
      id: "qhd-bitmask",
      group: "dp-search-adv",
      title: "Quy hoạch động Bitmask",
      titleEn: "Bitmask / Subset DP",
      complexity: "O(2^N · N^2) hoặc O(2^N · N)",
      bounds: "N <= 20",

      idea: [
        "Dùng số nguyên `mask ∈ [0..2^N - 1]` mã hóa tập phần tử đã chọn với `N <= 20`.",
        "Chuyển trạng thái `mask -> mask | (1 << v)` khi thêm phần tử `v` chưa có (`!(mask & (1 << v))`).",
        "Gộp các hoán vị cùng tập đã đi qua giúp giảm độ phức tạp từ `O(N!)` xuống `O(2^N · N^2)`."
      ],

      conditions: [
        "Số đối tượng nhỏ (`N <= 20`) và quyết định tiếp theo chỉ phụ thuộc tập đã chọn (kèm phần tử cuối nếu cần).",
        "**Ví dụ:** Hành trình ngắn nhất (`TSP`): `dp[mask][u]` là chi phí nhỏ nhất đi qua tập `mask`, kết thúc tại `u`."
      ],

      techniques: [
        {
          label: "Thao tác bit cốt lõi",
          detail: "Kiểm tra bit `(mask >> v) & 1`, bật bit `mask | (1 << v)` và tắt bit `mask ^ (1 << v)` trong `O(1)`."
        },
        {
          label: "Thứ tự duyệt mask tăng dần",
          detail: "Vì `mask < mask | (1 << v)`, duyệt `mask` từ `0` đến `(1 << n) - 1` đảm bảo trạng thái nhỏ hơn luôn tính trước."
        },
        {
          label: "Duyệt mọi tập con của mask trong O(3^N)",
          detail: "Dùng vòng lặp `for (int sub = mask; sub > 0; sub = (sub - 1) & mask)` để phân hoạch tập con tối ưu."
        }
      ],

      applications: [
        "Tìm hành trình Hamilton ngắn nhất (bài toán người du lịch TSP) trên đồ thị có trọng số.",
        "Ghép cặp tối ưu `N` việc cho `N` người với bảng chi phí `c[i][j]` trong `O(2^N · N)`.",
        "Đếm số hoán vị thỏa ràng buộc kề nhau hoặc phủ lưới bằng gạch domino (`Broken Profile`)."
      ],

      pitfalls: [
        {
          wrong: "if (mask & 1 << v == 0)",
          right: "if (!(mask & (1 << v)))",
          note: "Toán tử `==` ưu tiên cao hơn `&`, thiếu ngoặc gây sai điều kiện."
        },
        {
          wrong: "Cộng w[u][v] trực tiếp khi dp[mask][u] == INF",
          right: "if (dp[mask][u] == INF) continue;",
          note: "Cộng trọng số vào `INF` có thể tràn số hoặc tạo trạng thái sai."
        }
      ],

      visual: {
        mode: "diagram",
        caption: "Chuyển trạng thái Bitmask DP: từ mask = 5 (đã thăm {0, 2}, ở u = 2) thêm đỉnh v = 3",
        blocks: [
          {
            type: "array",
            label: "Trạng thái hiện tại mask = 5 = (0101)₂ (đã thăm {0, 2}, đang ở u = 2)",
            cells: ["0", "1", "0", "1"],
            indices: ["bit 3 (v=3)", "bit 2 (u=2)", "bit 1", "bit 0"],
            active: [1],
            done: [3],
            muted: [0, 2],
            pointers: [{ idx: 0, text: "thêm v = 3" }],
            style: "cells"
          },
          {
            type: "arrow",
            text: "!(mask & (1 << 3))  ⇒  nmask = mask | (1 << 3) = 13;  dp[13][3] = min(dp[13][3], dp[5][2] + w[2][3])"
          },
          {
            type: "array",
            label: "Trạng thái mới nmask = 13 = (1101)₂ (đã thăm {0, 2, 3}, kết thúc tại v = 3)",
            cells: ["1", "1", "0", "1"],
            indices: ["bit 3 (v=3)", "bit 2", "bit 1", "bit 0"],
            active: [0],
            done: [1, 3],
            muted: [2],
            style: "cells"
          }
        ]
      },

      code: {
        headers: "<algorithm>, <vector>",
        snippet: [
          "// Hành trình ngắn nhất xuất phát từ đỉnh 0 đi qua mọi đỉnh: O(2^N * N^2)",
          "long long hanh_trinh_ngan_nhat(const std::vector<std::vector<long long>>& w) {",
          "    const long long INF = 1000000000000000000LL;",
          "    int n = static_cast<int>(w.size()), full = (1 << n) - 1;",
          "    std::vector<std::vector<long long>> dp(1 << n, std::vector<long long>(n, INF));",
          "    dp[1][0] = 0; // Bắt đầu tại đỉnh 0 với tập chỉ gồm {0}",
          "    for (int mask = 1; mask <= full; ++mask) {",
          "        for (int u = 0; u < n; ++u) {",
          "            if (dp[mask][u] == INF) continue;",
          "            for (int v = 0; v < n; ++v) {",
          "                if ((mask & (1 << v)) || w[u][v] >= INF) continue; // Bỏ đỉnh đã thăm hoặc không có cạnh",
          "                int nmask = mask | (1 << v);",
          "                dp[nmask][v] = std::min(dp[nmask][v], dp[mask][u] + w[u][v]);",
          "            }",
          "        }",
          "    }",
          "    long long ans = INF;",
          "    for (int u = 0; u < n; ++u) ans = std::min(ans, dp[full][u]);",
          "    return ans;",
          "}"
        ].join("\n")
      }
    }
  ]
};
