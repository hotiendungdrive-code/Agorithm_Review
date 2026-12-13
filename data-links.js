window.DATA_LINKS = {
  // ===========================================================================
  // 1. 6 MẠCH TIẾN HÓA KIẾN THỨC CỐT LÕI
  // ===========================================================================
  chains: [
    {
      id: "mach-dem-truy-van",
      title: "Từ Đếm đến Truy vấn đoạn",
      summary: "Tiến hóa từ biểu diễn số cơ bản, đếm tần suất, nén miền và cộng dồn tĩnh đến các cấu trúc truy vấn đoạn nhanh.",
      steps: [
        [{ tab: "ds", id: "du-lieu-co-so" }],
        [{ tab: "algo", id: "dem-phan-phoi" }],
        [
          { tab: "algo", id: "nen-toa-do" },
          { tab: "algo", id: "cong-don-mang-hieu" }
        ],
        [
          { tab: "ds", id: "fenwick-tree" },
          { tab: "ds", id: "segment-tree" },
          { tab: "ds", id: "sparse-table" }
        ]
      ]
    },
    {
      id: "mach-sap-xep-thu-hep",
      title: "Từ Sắp xếp đến Thu hẹp không gian",
      summary: "Thiết lập thứ tự trên dữ liệu để khai thác tính đơn điệu, loại bỏ trạng thái dư thừa và chia đôi không gian tìm kiếm.",
      steps: [
        [{ tab: "ds", id: "mang-struct" }],
        [{ tab: "algo", id: "sap-xep" }],
        [
          { tab: "algo", id: "tim-kiem-nhi-phan" },
          { tab: "algo", id: "hai-con-tro" },
          { tab: "algo", id: "tham-lam" }
        ],
        [{ tab: "adv", id: "meet-in-the-middle" }]
      ]
    },
    {
      id: "mach-de-quy-qhd",
      title: "Từ Đệ quy đến Quy hoạch động",
      summary: "Chuyển từ vét cạn và cắt nhánh sang lưu bài toán con trùng lặp, mở rộng dần sang hai chiều, đoạn và tập con.",
      steps: [
        [{ tab: "algo", id: "de-quy" }],
        [
          { tab: "algo", id: "quay-lui-nhanh-can" },
          { tab: "algo", id: "bitmask" }
        ],
        [{ tab: "algo", id: "qhd-1d" }],
        [
          { tab: "algo", id: "lis-lcs" },
          { tab: "algo", id: "cai-tui" },
          { tab: "algo", id: "qhd-luoi" }
        ],
        [
          { tab: "adv", id: "qhd-doan" },
          { tab: "adv", id: "qhd-bitmask" }
        ]
      ]
    },
    {
      id: "mach-do-thi-cay",
      title: "Từ Hàng đợi đến Đồ thị & Cây",
      summary: "Ứng dụng cấu trúc tuyến tính và Heap để duyệt đồ thị, tìm đường đi ngắn nhất, thứ tự phụ thuộc và xử lý cây.",
      steps: [
        [
          { tab: "ds", id: "ngan-xep" },
          { tab: "ds", id: "hang-doi-deque" },
          { tab: "ds", id: "heap-priority-queue" }
        ],
        [{ tab: "adv", id: "duyet-do-thi-dfs-bfs" }],
        [
          { tab: "adv", id: "dijkstra-bfs01" },
          { tab: "adv", id: "bellman-ford-floyd" },
          { tab: "adv", id: "topo-dag" }
        ],
        [
          { tab: "adv", id: "cay-khung-nho-nhat" },
          { tab: "adv", id: "thuat-toan-tren-cay" }
        ]
      ]
    },
    {
      id: "mach-xau",
      title: "Xử lý & Tìm khớp Xâu",
      summary: "Từ lưu trữ chuỗi động đến so khớp mẫu tuyến tính và đối chiếu đoạn con trong `O(1)` nhờ hàm băm đa thức.",
      steps: [
        [{ tab: "ds", id: "vector-string" }],
        [
          { tab: "adv", id: "rolling-hash" },
          { tab: "adv", id: "kmp-prefix" }
        ]
      ]
    },
    {
      id: "mach-toan-so-hoc",
      title: "Nền tảng Toán & Số học",
      summary: "Từ biến đổi đại số và tính chất ước số đến sàng nhanh, số học modulo, tổ hợp và nguyên lý đếm nâng cao.",
      steps: [
        [
          { tab: "math", id: "tong-day-so" },
          { tab: "math", id: "chia-het-uoc-so" },
          { tab: "math", id: "bien-doi-dai-so" }
        ],
        [
          { tab: "algo", id: "sang-nguyen-to" },
          { tab: "algo", id: "euclid-luy-thua" },
          { tab: "math", id: "dong-du-giai-thua" }
        ],
        [
          { tab: "math", id: "to-hop-chia-keo" },
          { tab: "math", id: "bu-tru-dirichlet" }
        ]
      ]
    }
  ],

  // ===========================================================================
  // 2. CẠNH QUAN HỆ TRỰC TIẾP GIỮA CÁC KIẾN THỨC
  // ===========================================================================
  edges: [
    // Dữ liệu cơ sở, lưu trữ & truy vấn đoạn
    { from: { tab: "ds", id: "du-lieu-co-so" }, to: { tab: "algo", id: "so-nguyen-lon" }, note: "Mở rộng khi giá trị vượt `long long`" },
    { from: { tab: "algo", id: "so-nguyen-lon" }, to: { tab: "ds", id: "vector-string" }, note: "Lưu trữ chữ số bằng chuỗi" },
    { from: { tab: "ds", id: "set-map" }, to: { tab: "algo", id: "dem-phan-phoi" }, note: "Thay mảng đếm khi miền lớn, N nhỏ" },
    { from: { tab: "ds", id: "mang-struct" }, to: { tab: "algo", id: "sap-xep" }, note: "Định nghĩa khóa so sánh nhiều trường" },
    { from: { tab: "algo", id: "sap-xep" }, to: { tab: "algo", id: "nen-toa-do" }, note: "Sắp xếp và lọc trùng tạo chỉ số" },
    { from: { tab: "algo", id: "nen-toa-do" }, to: { tab: "ds", id: "fenwick-tree" }, note: "Thu gọn miền giá trị vào cây BIT" },
    { from: { tab: "algo", id: "cong-don-mang-hieu" }, to: { tab: "ds", id: "fenwick-tree" }, note: "Thêm cập nhật điểm kèm truy vấn tiền tố" },
    { from: { tab: "ds", id: "fenwick-tree" }, to: { tab: "ds", id: "segment-tree" }, note: "Mở rộng sang phép toán không có nghịch đảo" },
    { from: { tab: "ds", id: "segment-tree" }, to: { tab: "ds", id: "sparse-table" }, note: "Đạt `O(1)` với mảng tĩnh, phép lũy đẳng" },
    { from: { tab: "algo", id: "cong-don-mang-hieu" }, to: { tab: "algo", id: "qhd-luoi" }, note: "Tổng tiền tố 2D tính nhanh hình chữ nhật" },

    // Sắp xếp, đơn điệu, hai con trỏ & thu hẹp không gian
    { from: { tab: "ds", id: "ngan-xep" }, to: { tab: "algo", id: "don-dieu" }, note: "Tìm phần tử lớn/nhỏ hơn gần nhất `O(N)`" },
    { from: { tab: "ds", id: "hang-doi-deque" }, to: { tab: "algo", id: "don-dieu" }, note: "Duy trì cực trị cửa sổ trượt `O(N)`" },
    { from: { tab: "algo", id: "sap-xep" }, to: { tab: "algo", id: "hai-con-tro" }, note: "Tạo tính đơn điệu để dịch hai đầu" },
    { from: { tab: "algo", id: "sap-xep" }, to: { tab: "algo", id: "tim-kiem-nhi-phan" }, note: "Điều kiện tiên quyết để chia đôi đoạn tìm" },
    { from: { tab: "algo", id: "sap-xep" }, to: { tab: "algo", id: "tham-lam" }, note: "Ưu tiên ứng viên tối ưu theo thứ tự" },
    { from: { tab: "ds", id: "heap-priority-queue" }, to: { tab: "algo", id: "tham-lam" }, note: "Lấy phần tử cực trị động `O(log N)`" },
    { from: { tab: "algo", id: "tim-kiem-nhi-phan" }, to: { tab: "adv", id: "meet-in-the-middle" }, note: "Ghép kết quả nửa đầu với nửa sau" },
    { from: { tab: "algo", id: "bitmask" }, to: { tab: "adv", id: "meet-in-the-middle" }, note: "Sinh toàn bộ trạng thái từng nửa tập" },

    // Đệ quy, bitmask & quy hoạch động
    { from: { tab: "algo", id: "de-quy" }, to: { tab: "algo", id: "qhd-1d" }, note: "Ghi nhớ trạng thái tránh tính lặp" },
    { from: { tab: "algo", id: "tim-kiem-nhi-phan" }, to: { tab: "algo", id: "lis-lcs" }, note: "Hạ LIS từ `O(N^2)` xuống `O(N log N)`" },
    { from: { tab: "algo", id: "don-dieu" }, to: { tab: "algo", id: "qhd-1d" }, note: "Tối ưu chuyển trạng thái bằng deque đơn điệu" },
    { from: { tab: "algo", id: "qhd-1d" }, to: { tab: "algo", id: "cai-tui" }, note: "Mở rộng trạng thái thêm chiều dung lượng" },
    { from: { tab: "algo", id: "bitmask" }, to: { tab: "adv", id: "qhd-bitmask" }, note: "Mã hóa tập con đã chọn thành số nguyên" },
    { from: { tab: "algo", id: "qhd-1d" }, to: { tab: "adv", id: "qhd-doan" }, note: "Chuyển bài toán con sang đoạn `[L, R]`" },
    { from: { tab: "ds", id: "segment-tree" }, to: { tab: "algo", id: "lis-lcs" }, note: "Truy vấn cực đại tiền tố tối ưu QHĐ" },

    // Đồ thị & Cây
    { from: { tab: "ds", id: "hang-doi-deque" }, to: { tab: "adv", id: "dijkstra-bfs01" }, note: "Đẩy cạnh 0 vào đầu, cạnh 1 vào cuối" },
    { from: { tab: "ds", id: "heap-priority-queue" }, to: { tab: "adv", id: "dijkstra-bfs01" }, note: "Chọn đỉnh khoảng cách nhỏ nhất `O(log V)`" },
    { from: { tab: "adv", id: "dijkstra-bfs01" }, to: { tab: "adv", id: "bellman-ford-floyd" }, note: "Mở rộng cho cạnh âm và mọi cặp đỉnh" },
    { from: { tab: "adv", id: "duyet-do-thi-dfs-bfs" }, to: { tab: "adv", id: "topo-dag" }, note: "Sắp thứ tự đỉnh theo bậc vào hoặc DFS" },
    { from: { tab: "adv", id: "topo-dag" }, to: { tab: "algo", id: "qhd-1d" }, note: "Tính QHĐ dọc thứ tự không chu trình" },
    { from: { tab: "ds", id: "dsu" }, to: { tab: "adv", id: "cay-khung-nho-nhat" }, note: "Kiểm tra chu trình khi chọn cạnh" },
    { from: { tab: "algo", id: "sap-xep" }, to: { tab: "adv", id: "cay-khung-nho-nhat" }, note: "Sắp cạnh tăng dần trọng số cho Kruskal" },
    { from: { tab: "adv", id: "duyet-do-thi-dfs-bfs" }, to: { tab: "adv", id: "thuat-toan-tren-cay" }, note: "Duyệt DFS tạo Euler Tour và độ sâu" },
    { from: { tab: "ds", id: "sparse-table" }, to: { tab: "adv", id: "thuat-toan-tren-cay" }, note: "Nhảy nhị phân tìm LCA trong `O(log N)`" },

    // Xâu
    { from: { tab: "math", id: "dong-du-giai-thua" }, to: { tab: "adv", id: "rolling-hash" }, note: "Băm đa thức theo modulo giảm đụng độ" },
    { from: { tab: "algo", id: "tim-kiem-nhi-phan" }, to: { tab: "adv", id: "rolling-hash" }, note: "Tìm tiền tố chung hoặc đoạn đối xứng" },
    { from: { tab: "ds", id: "vector-string" }, to: { tab: "adv", id: "kmp-prefix" }, note: "Tính mảng tiền tố khớp xâu `O(N)`" },

    // Toán học, số học & hình học
    { from: { tab: "math", id: "co-so-bat-bien" }, to: { tab: "algo", id: "bitmask" }, note: "Biểu diễn trạng thái nhị phân" },
    { from: { tab: "math", id: "hinh-hoc-nguyen" }, to: { tab: "algo", id: "sap-xep" }, note: "Sắp xếp điểm theo tọa độ hoặc góc" },
    { from: { tab: "math", id: "chia-het-uoc-so" }, to: { tab: "algo", id: "sang-nguyen-to" }, note: "Lọc nguyên tố và tách thừa số nhanh" },
    { from: { tab: "algo", id: "euclid-luy-thua" }, to: { tab: "math", id: "to-hop-chia-keo" }, note: "Tính nghịch đảo modulo cho `C(n, k)`" },
    { from: { tab: "math", id: "dong-du-giai-thua" }, to: { tab: "math", id: "to-hop-chia-keo" }, note: "Tiền xử lý giai thừa tính tổ hợp `O(1)`" },
    { from: { tab: "math", id: "bien-doi-dai-so" }, to: { tab: "algo", id: "dem-phan-phoi" }, note: "Cô lập biến độc lập để đếm cặp `O(N)`" },
    { from: { tab: "algo", id: "sang-nguyen-to" }, to: { tab: "math", id: "bu-tru-dirichlet" }, note: "Tách ước nguyên tố cho đếm bù trừ" },
    { from: { tab: "math", id: "tong-day-so" }, to: { tab: "algo", id: "tim-kiem-nhi-phan" }, note: "Công thức tổng đóng kiểm tra ngưỡng `O(1)`" }
  ],

  // ===========================================================================
  // 3. 12 TỔ HỢP ĐA THUẬT TOÁN KINH ĐIỂN
  // ===========================================================================
  combos: [
    {
      id: "chat-nhi-phan-kiem-tra",
      category: "Tối ưu cực trị",
      title: "Chặt nhị phân đáp số + Tham lam / Hai con trỏ / BFS",
      parts: [
        { tab: "algo", id: "tim-kiem-nhi-phan" },
        { tab: "algo", id: "tham-lam" },
        { tab: "algo", id: "hai-con-tro" },
        { tab: "adv", id: "duyet-do-thi-dfs-bfs" }
      ],
      problem: "Tìm cực đại của cực tiểu (hoặc ngược lại) khi tính khả thi đơn điệu theo đáp án.",
      how: "Cố định ngưỡng **mid** rồi dùng tham lam, hai con trỏ hoặc BFS kiểm tra khả thi trong `O(N)`."
    },
    {
      id: "nen-toa-do-cay-truy-van",
      category: "Truy vấn đoạn",
      title: "Nén tọa độ + Fenwick Tree / Segment Tree",
      parts: [
        { tab: "algo", id: "nen-toa-do" },
        { tab: "ds", id: "fenwick-tree" },
        { tab: "ds", id: "segment-tree" }
      ],
      problem: "Đếm nghịch thế, truy vấn tần suất hoặc cực trị trên miền giá trị lớn tới `10^9`.",
      how: "Ánh xạ giá trị xuất hiện về `[1..N]` rồi cập nhật và truy vấn trên BIT/Segment Tree trong `O(log N)`."
    },
    {
      id: "sap-xep-ky-thuat-day",
      category: "Kỹ thuật dãy",
      title: "Sắp xếp + Hai con trỏ / Ngăn xếp đơn điệu + Tổng tiền tố",
      parts: [
        { tab: "algo", id: "sap-xep" },
        { tab: "algo", id: "hai-con-tro" },
        { tab: "algo", id: "don-dieu" },
        { tab: "algo", id: "cong-don-mang-hieu" }
      ],
      problem: "Tìm đoạn con tối ưu theo tổng, biên cực trị hoặc độ dài thỏa ràng buộc cho trước.",
      how: "Tiền xử lý tổng cộng dồn hoặc sắp xếp, rồi duyệt tuyến tính bằng hai con trỏ hay ngăn xếp đơn điệu."
    },
    {
      id: "euler-tour-cay-truy-van",
      category: "Đồ thị & Cây",
      title: "Euler Tour (Cây) + Fenwick Tree / Segment Tree",
      parts: [
        { tab: "adv", id: "thuat-toan-tren-cay" },
        { tab: "ds", id: "fenwick-tree" },
        { tab: "ds", id: "segment-tree" }
      ],
      problem: "Cập nhật giá trị nút và truy vấn tổng hoặc cực trị trên toàn bộ cây con.",
      how: "Dùng DFS gán `tin[u], tout[u]` để biến mỗi cây con thành đoạn liên tiếp trên BIT/Segment Tree."
    },
    {
      id: "rolling-hash-nhi-phan",
      category: "Xâu",
      title: "Rolling Hash + Tìm kiếm nhị phân",
      parts: [
        { tab: "adv", id: "rolling-hash" },
        { tab: "algo", id: "tim-kiem-nhi-phan" }
      ],
      problem: "Tìm tiền tố chung dài nhất, xâu con lặp hoặc xâu đối xứng dài nhất trên chuỗi lớn.",
      how: "Chặt nhị phân theo độ dài cần tìm và đối chiếu hai xâu con trong `O(1)` nhờ mã băm tiền tố."
    },
    {
      id: "dai-so-cong-don-dem",
      category: "Toán & Đếm",
      title: "Biến đổi đại số + Tổng tiền tố + Đếm phân phối / `std::map`",
      parts: [
        { tab: "math", id: "bien-doi-dai-so" },
        { tab: "algo", id: "cong-don-mang-hieu" },
        { tab: "algo", id: "dem-phan-phoi" },
        { tab: "ds", id: "set-map" }
      ],
      problem: "Đếm cặp chỉ số hoặc đoạn con thỏa phương trình tổng, hiệu, trung bình hay đồng dư.",
      how: "Tách biến đổi điều kiện về hai vế độc lập `i` và `j`, rồi đếm giá trị khớp bằng mảng hoặc `map`."
    },
    {
      id: "topo-qhd-dag",
      category: "Đồ thị & Cây",
      title: "Sắp xếp Tô-pô + Quy hoạch động trên DAG",
      parts: [
        { tab: "adv", id: "topo-dag" },
        { tab: "algo", id: "qhd-1d" }
      ],
      problem: "Tìm đường đi dài nhất, ngắn nhất hoặc đếm số đường đi trên đồ thị có hướng không chu trình.",
      how: "Sắp đỉnh theo thứ tự Tô-pô để mọi đỉnh tiền nhiệm hoàn tất trước khi chuyển trạng thái QHĐ."
    },
    {
      id: "dijkstra-bfs-phan-tang",
      category: "Đồ thị & Cây",
      title: "Dijkstra / BFS + Trạng thái mở rộng (Đồ thị phân tầng)",
      parts: [
        { tab: "adv", id: "dijkstra-bfs01" },
        { tab: "adv", id: "duyet-do-thi-dfs-bfs" },
        { tab: "algo", id: "bitmask" }
      ],
      problem: "Tìm đường đi ngắn nhất kèm ràng buộc phụ như lượt miễn phí, nhiên liệu hay tập khóa.",
      how: "Mở rộng mỗi đỉnh thành trạng thái `(u, state)` rồi chạy Dijkstra hoặc BFS trên đồ thị phân tầng."
    },
    {
      id: "dsu-sap-xep-ngoai-tuyen",
      category: "Đồ thị & Cây",
      title: "DSU + Sắp xếp (Kruskal & Truy vấn ngoại tuyến)",
      parts: [
        { tab: "ds", id: "dsu" },
        { tab: "algo", id: "sap-xep" },
        { tab: "adv", id: "cay-khung-nho-nhat" }
      ],
      problem: "Tìm cây khung nhỏ nhất hoặc hỏi liên thông khi chỉ kích hoạt cạnh dưới ngưỡng trọng số.",
      how: "Sắp xếp cạnh và truy vấn theo cùng thứ tự, nạp dần cạnh vào DSU trước khi trả lời từng truy vấn."
    },
    {
      id: "mitm-bitmask-nhi-phan",
      category: "Tối ưu tìm kiếm",
      title: "Meet-in-the-Middle + Bitmask + Tìm kiếm nhị phân",
      parts: [
        { tab: "adv", id: "meet-in-the-middle" },
        { tab: "algo", id: "bitmask" },
        { tab: "algo", id: "tim-kiem-nhi-phan" }
      ],
      problem: "Chọn tập con tối ưu hoặc đếm tập con thỏa tổng khi `N` khoảng `30..40` vượt vét cạn `2^N`.",
      how: "Chia đôi thành hai nửa `N/2`, sinh tổng bằng bitmask, sắp xếp một nửa rồi chặt nhị phân ghép cặp."
    },
    {
      id: "spf-dem-bu-tru",
      category: "Toán & Đếm",
      title: "Sàng ước nhỏ nhất (SPF) + Đếm phân phối + Bù trừ",
      parts: [
        { tab: "algo", id: "sang-nguyen-to" },
        { tab: "algo", id: "dem-phan-phoi" },
        { tab: "math", id: "bu-tru-dirichlet" }
      ],
      problem: "Đếm số cặp nguyên tố cùng nhau hoặc thống kê bội chung trên mảng số nguyên lớn.",
      how: "Phân tích nhanh thừa số nguyên tố nhờ mảng SPF, đếm bội số rồi áp dụng nguyên lý bù trừ."
    },
    {
      id: "qhd-toi-uu-chuyen-trang-thai",
      category: "Tối ưu QHĐ",
      title: "Quy hoạch động + Tìm kiếm nhị phân / Deque đơn điệu / Segment Tree",
      parts: [
        { tab: "algo", id: "qhd-1d" },
        { tab: "algo", id: "tim-kiem-nhi-phan" },
        { tab: "algo", id: "don-dieu" },
        { tab: "ds", id: "segment-tree" }
      ],
      problem: "Công thức chuyển trạng thái QHĐ tốn `O(N)` mỗi bước khiến tổng độ phức tạp `O(N^2)` quá chậm.",
      how: "Rút gọn tìm cực trị xuống `O(1)` bằng deque đơn điệu hoặc `O(log N)` bằng nhị phân/Segment Tree."
    }
  ]
};
