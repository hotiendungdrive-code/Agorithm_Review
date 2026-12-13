window.DATA_DS = {
  overview: {
    title: "Đối chiếu nhanh các cấu trúc dữ liệu",
    columns: ["Cấu trúc", "Truy cập", "Thêm / Xóa", "Tìm kiếm", "Đặc trưng cốt lõi"],
    rows: [
      ["Mảng tĩnh (`array`)", "`O(1)`", "`O(N)`", "`O(N)` / `O(log N)`*", "Vùng nhớ liên tiếp; *nhị phân khi đã sắp xếp"],
      ["`std::vector`", "`O(1)`", "Cuối `O(1)`* / Giữa `O(N)`", "`O(N)` / `O(log N)`", "Cấp phát động; *khấu hao ở cuối"],
      ["`std::stack` / `queue` / `deque`", "Đầu/cuối `O(1)`", "Đầu/cuối `O(1)`", "—", "LIFO / FIFO / Hai đầu; hỗ trợ đơn điệu"],
      ["`std::priority_queue` (Heap)", "Đỉnh `O(1)`", "`O(log N)`", "—", "Luôn lấy cực đại/cực tiểu nhanh"],
      ["`std::set` / `std::map`", "`O(log N)`", "`O(log N)`", "`O(log N)`", "Cây tự cân bằng, duy trì thứ tự tăng dần"],
      ["`std::unordered_map`", "`O(1)` TB", "`O(1)` TB", "`O(1)` TB", "Bảng băm, không thứ tự; xấu nhất `O(N)`"],
      ["DSU (Disjoint Set)", "`O(alpha(N))`", "Gộp `O(alpha(N))`", "Tìm gốc `O(alpha(N))`", "Quản lý thành phần liên thông động"],
      ["Fenwick Tree (BIT)", "—", "Điểm `O(log N)`", "Tiền tố `O(log N)`", "Gọn, hằng số nhỏ; phép toán có nghịch đảo"],
      ["Segment Tree", "—", "Điểm/Đoạn `O(log N)`", "Đoạn `O(log N)`", "Tổng quát mọi phép toán kết hợp + Lazy"],
      ["Sparse Table", "—", "Tĩnh (không sửa)", "Đoạn `O(1)`", "Dựng `O(N log N)`; phép toán lũy đẳng (`min`/`max`/`gcd`)"]
    ]
  },

  groups: [
    { id: "primitive", label: "Cơ sở" },
    { id: "linear", label: "Tuyến tính & Hàng đợi" },
    { id: "assoc", label: "Tập hợp & Ánh xạ" },
    { id: "advanced", label: "Cấu trúc nâng cao" }
  ],

  items: [
    // =========================================================================
    // 1. DỮ LIỆU CƠ SỞ
    // =========================================================================
    {
      id: "du-lieu-co-so",
      group: "primitive",
      title: "Dữ liệu cơ sở",
      titleEn: "Primitive Types",
      complexity: "Thao tác O(1)",
      bounds: "int <= 2*10^9 | long long <= 9*10^18 | double ~15 chữ số",
      essence: [
        "Mọi kiểu dữ liệu cơ sở đều biểu diễn bằng chuỗi bit có kích thước cố định trong bộ nhớ, dẫn tới giới hạn miền giá trị và độ chính xác.",
        "Số nguyên (`int`, `long long`) lưu chính xác tuyệt đối nhưng có thể **tràn số (overflow)** khi kết quả vượt biên; số thực (`double`) lưu dạng dấu phẩy động IEEE 754 nên luôn tồn tại **sai số làm tròn**.",
        "Chọn đúng kiểu ngay từ công thức trung gian (đặc biệt phép nhân, tổng tích lũy, bình phương) quyết định tính đúng đắn của toàn bộ thuật toán."
      ],
      conditions: [
        "Dùng `int` khi mọi giá trị và kết quả trung gian nằm trong `[-2*10^9, 2*10^9]`.",
        "Dùng `long long` khi tổng/tích vượt `2*10^9` (tối đa khoảng `9.22 * 10^18`).",
        "Dùng `double` (ưu tiên hơn `float`) cho bài toán hình học, xác suất, trung bình có phần thập phân; so sánh qua hằng số sai số `EPS`.",
        "Mảng kích thước lớn (`>= 10^6` phần tử) khai báo ở phạm vi toàn cục (vùng nhớ tĩnh/BSS) để tránh tràn Stack và được khởi tạo mặc định bằng `0`."
      ],
      table: {
        headers: ["Kiểu dữ liệu", "Kích thước", "Miền giá trị xấp xỉ", "Ghi chú sử dụng"],
        rows: [
          ["`int`", "4 byte (32 bit)", "`-2.14 * 10^9` .. `+2.14 * 10^9`", "Mặc định cho chỉ số, đếm nhỏ (`<= 2^31 - 1`)"],
          ["`long long`", "8 byte (64 bit)", "`-9.22 * 10^18` .. `+9.22 * 10^18`", "Tổng lớn, tích hai số `int`, giá trị `<= 2^63 - 1`"],
          ["`double`", "8 byte (64 bit)", "`+-1.7 * 10^308` (15–17 chữ số đúng)", "Số thực chuẩn; không dùng `==` trực tiếp"],
          ["`char`", "1 byte (8 bit)", "`-128..127` hoặc `0..255` (ASCII)", "Ký tự đơn; `'0'`=48, `'A'`=65, `'a'`=97"],
          ["`bool`", "1 byte", "`false` (`0`) / `true` (`1`)", "Cờ đánh dấu trạng thái logic"]
        ]
      },
      techniques: [
        {
          label: "Định dạng in số thực",
          detail: "Dùng `std::fixed << std::setprecision(k)` (`<iomanip>`) để in cố định `k` chữ số thập phân, tránh trình biên dịch tự chuyển sang dạng khoa học (`1.2e+06`)."
        },
        {
          label: "Ép kiểu tránh tràn trung gian",
          detail: "Viết `1LL * a * b` hoặc `static_cast<long long>(a) * b` để ép phép tính lên 64-bit **trước** khi thực hiện phép nhân."
        },
        {
          label: "Chia nguyên & Chia dư an toàn",
          detail: "Làm tròn lên (với `a >= 0, b > 0`): `(a + b - 1) / b`. Chia dư luôn không âm trong `[0..m-1]`: `(a % m + m) % m`."
        },
        {
          label: "Chuyển đổi ký tự số & size_t",
          detail: "Ký tự `'0'..'9'` sang số: `c - '0'`; ngược lại `char('0' + d)`. Khi trừ `v.size()` luôn ép `(int)v.size() - 1` để tránh underflow kiểu không dấu `size_t`."
        }
      ],
      pitfalls: [
        {
          wrong: "`std::cout << x;` (với `x = 1234567.5`)",
          right: "`std::cout << std::fixed << std::setprecision(2) << x;`",
          note: "Mặc định `std::cout` chỉ in 6 chữ số có nghĩa và tự đổi số lớn thành `1.23457e+06`. Cần `<iomanip>`."
        },
        {
          wrong: "`if (a == b)` với `double a, b`",
          right: "`if (std::fabs(a - b) < EPS)` (`const double EPS = 1e-9;`)",
          note: "Biểu diễn nhị phân gây sai số nhỏ (VD `0.1 + 0.2 != 0.3`), luôn so sánh qua sai số `EPS`."
        },
        {
          wrong: "`long long p = a * b;` (với `int a, b`)",
          right: "`long long p = 1LL * a * b;`",
          note: "Phép `a * b` tính bằng `int` và tràn **trước** khi gán vào `p`."
        },
        {
          wrong: "`std::ceil((double)a / b)` cho số nguyên lớn",
          right: "`(a + b - 1) / b` (khi `a >= 0, b > 0`)",
          note: "`double` mất chính xác khi số nguyên `> 2^53`; phép chia nguyên làm tròn lên chính xác tuyệt đối."
        },
        {
          wrong: "`int r = a % m;` khi `a < 0`",
          right: "`int r = (a % m + m) % m;`",
          note: "Trong C++, `-7 % 5 == -2` (giữ dấu số bị chia), dễ gây truy cập chỉ số mảng âm."
        },
        {
          wrong: "`long long p = std::pow(2, 60);`",
          right: "`1LL << 60` hoặc tự viết hàm lũy thừa nhị phân nguyên",
          note: "`std::pow` tính trên `double`, gây sai số làm tròn khi kết quả nguyên lớn."
        },
        {
          wrong: "`for (int i = 0; i <= v.size() - 1; ++i)`",
          right: "`for (int i = 0; i < (int)v.size(); ++i)`",
          note: "`v.size()` là `size_t` (không dấu); khi `v` rỗng, `0 - 1` tràn thành `18446744073709551615`."
        },
        {
          wrong: "Khai báo `int a[1000005];` bên trong hàm",
          right: "Khai báo `int a[MAXN];` toàn cục (hoặc dùng `std::vector`)",
          note: "Mảng cục bộ lớn nằm trên Stack rất dễ gây tràn Stack (Runtime Error) và chứa giá trị rác."
        }
      ],
      applications: [
        "Tính toán số học chính xác trên số nguyên lớn (`<= 10^18`), số học đồng dư (`modulo`).",
        "Xử lý hình học phẳng, tìm kiếm nhị phân trên số thực cần định dạng đầu ra chuẩn xác.",
        "Chuyển đổi giữa biểu diễn chuỗi ký tự và giá trị số khi xử lý số nguyên lớn dạng xâu."
      ],
      visual: {
        mode: "diagram",
        caption: "Minh họa ép kiểu tránh tràn 32-bit và chuẩn hóa phép chia dư số âm",
        blocks: [
          {
            type: "array",
            label: "Tràn số khi nhân hai biến int (a = 100000, b = 100000)",
            cells: ["a * b (32-bit int)", "tràn -> 1410065408", "1LL * a * b (64-bit)", "đúng -> 10000000000"],
            active: [1],
            done: [3]
          },
          {
            type: "arrow",
            text: "Số thực: 0.1 + 0.2 = 0.30000000000000004  =>  kiểm tra std::fabs(x - 0.3) < EPS"
          },
          {
            type: "array",
            label: "Chia dư số âm với m = 5 (a = -7)",
            cells: ["-7 % 5 = -2", "(-2 + 5) = 3", "3 % 5 = 3"],
            active: [0],
            done: [2]
          }
        ]
      },
      code: {
        headers: "<iostream>, <iomanip>, <cmath>",
        snippet: `const double EPS = 1e-9;

// So sánh hai số thực an toàn theo sai số EPS
bool bang_nhau(double a, double b) {
    return std::fabs(a - b) < EPS;
}

// Chia dư luôn trả về giá trị trong [0..m-1]
long long chia_du(long long a, long long m) {
    return (a % m + m) % m;
}

// Chia nguyên làm tròn lên (a >= 0, b > 0) và nhân tránh tràn
long long chia_len(long long a, long long b) {
    return (a + b - 1) / b;
}

void in_so_thuc(double val, int a, int b) {
    long long tich = 1LL * a * b; // Ép 64-bit trước khi nhân
    std::cout << tich << '\\n';
    // In cố định 6 chữ số sau dấu phẩy, không dùng dạng e+
    std::cout << std::fixed << std::setprecision(6) << val << '\\n';
}`
      }
    },

    // =========================================================================
    // 2. MẢNG 1D/2D & STRUCT
    // =========================================================================
    {
      id: "mang-struct",
      group: "primitive",
      title: "Mảng 1D/2D & Struct",
      titleEn: "Array & Struct",
      complexity: "Truy cập O(1) | Duyệt O(N)",
      bounds: "1D: <= 10^7 | 2D: N*M <= 10^7",
      essence: [
        "**Mảng** là dãy ô nhớ cấp phát liên tiếp cùng kiểu; địa chỉ phần tử `a[i]` tính trực tiếp bằng `base + i * sizeof(T)` nên truy cập ngẫu nhiên mất `O(1)` và tận dụng tối đa bộ nhớ đệm (cache locality).",
        "**Mảng 2 chiều** `a[r][c]` thực chất được trải phẳng theo từng hàng (**row-major order**), vì vậy duyệt hàng ngoài – cột trong nhanh hơn rõ rệt so với cột ngoài – hàng trong.",
        "**`struct`** gom nhiều trường dữ liệu liên quan thành một kiểu duy nhất (tọa độ, đoạn thẳng, cạnh đồ thị), giúp giữ đồng bộ dữ liệu khi sắp xếp hay truyền tham số."
      ],
      conditions: [
        "Kích thước mảng phải cố định tại thời điểm biên dịch và tổng bộ nhớ không vượt giới hạn RAM (VD `10^7` phần tử `int` ≈ `40 MB`).",
        "Chọn thống nhất chỉ số **`0`-based** (`0..n-1`) hoặc **`1`-based** (`1..n`): `1`-based tiện cho mảng cộng dồn, DP, BIT/Segment Tree vì tránh xét `i - 1 < 0`.",
        "Muốn sắp xếp mảng `struct` bằng `std::sort`, cần định nghĩa quan hệ thứ tự yếu chặt (**strict weak ordering**: nếu `a < b` đúng thì `b < a` phải sai, `a < a` luôn sai)."
      ],
      techniques: [
        {
          label: "Hàm so sánh `operator<` trong struct",
          detail: "Định nghĩa `bool operator<(const diem& o) const` để `struct` dùng được trực tiếp trong `std::sort`, `std::set`, `std::priority_queue`."
        },
        {
          label: "Hàm comparator rời",
          detail: "Viết `bool cmp(const diem& a, const diem& b)` khi cần nhiều tiêu chí sắp xếp khác nhau trên cùng một kiểu `struct`."
        },
        {
          label: "Duyệt theo hàng (Row-Major)",
          detail: "Với `a[h][c]`, luôn đặt vòng lặp `i` (hàng) ở ngoài và `j` (cột) ở trong để đọc bộ nhớ tuần tự."
        },
        {
          label: "Khai báo kích thước dư biên",
          detail: "Đặt hằng `const int MAXN = 100005;` (dư vài ô) để dùng `1`-based an toàn mà không ghi đè ngoài mảng."
        }
      ],
      pitfalls: [
        {
          wrong: "`bool cmp(diem a, diem b) { return a.x <= b.x; }`",
          right: "`bool cmp(const diem& a, const diem& b) { return a.x < b.x; }`",
          note: "Dùng `<=` vi phạm strict weak ordering, có thể gây lỗi truy cập bộ nhớ (crash) trong `std::sort`."
        },
        {
          wrong: "`int f[10000][10000];`",
          right: "Tính trước bộ nhớ: `10^8 * 4 byte = 400 MB`",
          note: "Mảng 2D dễ vượt giới hạn bộ nhớ rất nhanh theo tích `R * C`."
        }
      ],
      applications: [
        "Lưu dãy số, bảng trạng thái quy hoạch động, ma trận kề hoặc lưới bản đồ 2D.",
        "Biểu diễn danh sách đoạn `[l, r]`, điểm `(x, y)`, cạnh `(u, v, w)` rồi sắp xếp theo khóa ưu tiên."
      ],
      visual: {
        mode: "diagram",
        caption: "Bố cục liên tiếp của mảng 1D (1-based) và lưới 2D (row-major)",
        blocks: [
          {
            type: "array",
            label: "Mảng 1D a[1..5] (truy cập trực tiếp O(1))",
            cells: ["0 (rào)", "12", "7", "25", "9", "18"],
            indices: ["0", "1", "2", "3", "4", "5"],
            muted: [0],
            active: [3],
            pointers: [{ idx: 3, text: "a[3]" }]
          },
          {
            type: "grid",
            label: "Mảng 2D mat[0..2][0..3] — lưu liên tiếp từng hàng",
            cols: ["c=0", "c=1", "c=2", "c=3"],
            rows: [
              { label: "r=0", cells: ["1", "2", "3", "4"] },
              { label: "r=1", cells: ["5", "6", "7", "8"] },
              { label: "r=2", cells: ["9", "10", "11", "12"] }
            ],
            active: [[1, 2]]
          }
        ]
      },
      code: {
        headers: "<algorithm>",
        snippet: `const int MAXN = 100005;

struct diem {
    int x, y;
    // Sắp xếp tăng dần theo x; nếu x bằng nhau thì giảm dần theo y
    bool operator<(const diem& o) const {
        if (x != o.x) return x < o.x;
        return y > o.y;
    }
};

diem ds[MAXN]; // Mảng toàn cục, không tốn Stack

void sap_xep_diem(int n) {
    // Sắp xếp đoạn 1-based: [ds + 1, ds + n + 1)
    std::sort(ds + 1, ds + n + 1);
}`
      }
    },

    // =========================================================================
    // 3. MẢNG ĐỘNG & XÂU
    // =========================================================================
    {
      id: "vector-string",
      group: "primitive",
      title: "Mảng động & Xâu",
      titleEn: "std::vector & std::string",
      complexity: "Cuối O(1)* | Giữa/Đầu O(N)",
      bounds: "N <= 10^6..10^7 (cấp phát trên Heap)",
      essence: [
        "**`std::vector<T>`** là mảng động liên tiếp trên Heap, tự mở rộng dung lượng (`capacity`) theo cấp số nhân (thường gấp đôi) khi đầy → thao tác `push_back` đạt **`O(1)` khấu hao**.",
        "**`std::string`** hoạt động như mảng ký tự động quản lý sẵn độ dài (`size()` mất `O(1)`), hỗ trợ nối cuối, cắt chuỗi con và tìm kiếm tiện lợi.",
        "Cả hai đều có vùng nhớ liên tiếp nên truy cập `[i]` tốn `O(1)`, nhưng chèn hoặc xóa ở đầu/giữa phải dịch chuyển toàn bộ phần sau mất `O(N)`."
      ],
      conditions: [
        "Dùng `std::vector` khi chưa biết trước kích thước, khi mảng 2D có độ dài mỗi hàng không đều (như danh sách kề đồ thị), hoặc cần mảng lớn trong phạm vi cục bộ.",
        "Gọi `v.reserve(n)` khi biết trước xấp xỉ số phần tử để tránh cấp phát lại và sao chép nhiều lần.",
        "Tránh dùng `v.insert(v.begin(), x)` hoặc `v.erase(v.begin())` trong vòng lặp (tổng `O(N^2)`); chuyển sang `std::deque` nếu cần sửa hai đầu."
      ],
      table: {
        headers: ["Thao tác", "Độ phức tạp", "Ghi chú"],
        rows: [
          ["`v[i]`, `v.back()`, `s[i]`", "`O(1)`", "Truy cập trực tiếp không kiểm tra biên"],
          ["`v.push_back(x)`, `v.pop_back()`", "`O(1)` khấu hao", "Nối/bỏ cuối dãy; tương tự `s.push_back(c)`"],
          ["`v.insert()`, `v.erase()` ở vị trí `k`", "`O(N - k)`", "Phải dời phần tử phía sau; tránh dùng ở đầu"],
          ["`s.substr(pos, len)`", "`O(len)`", "Tạo xâu bản sao mới bắt đầu tại `pos` dài `len`"],
          ["`s.find(sub)`", "`O(|s| * |sub|)`", "Trả về vị trí đầu tiên hoặc `std::string::npos`"]
        ]
      },
      techniques: [
        {
          label: "Nối xâu tuyến tính",
          detail: "Luôn dùng `s.push_back(c)` hoặc `s += t` (`O(|t|)` khấu hao); **không** viết `s = s + c` vì tạo bản sao toàn bộ `s` mỗi bước (`O(N^2)`)."
        },
        {
          label: "Khởi tạo nhanh kích thước & giá trị",
          detail: "`std::vector<int> a(n, 0);` hoặc mảng 2D động `std::vector<std::vector<int>> g(n + 1);`."
        },
        {
          label: "Truyền tham chiếu hằng",
          detail: "Khi truyền `vector`/`string` vào hàm, dùng `const std::vector<int>& a` hoặc `std::string& s` để tránh sao chép `O(N)` mỗi lần gọi."
        },
        {
          label: "Loại trùng sau khi sắp xếp",
          detail: "Kết hợp `std::sort(v.begin(), v.end())` và `v.erase(std::unique(v.begin(), v.end()), v.end())` để nén tọa độ."
        }
      ],
      pitfalls: [
        {
          wrong: "`s = s + c;` lặp `N` lần",
          right: "`s.push_back(c);` hoặc `s += c;`",
          note: "`s + c` sao chép toàn bộ `s` mỗi vòng lặp, biến `O(N)` thành `O(N^2)`."
        },
        {
          wrong: "`void f(std::vector<int> a)` (truyền tham trị)",
          right: "`void f(const std::vector<int>& a)`",
          note: "Truyền tham trị sao chép toàn bộ mảng mỗi lần gọi hàm (rất nghiêm trọng trong đệ quy/DFS)."
        },
        {
          wrong: "`if (s.find(\"ab\") != -1)`",
          right: "`if (s.find(\"ab\") != std::string::npos)`",
          note: "`find` trả về `size_t` không dấu; so sánh đúng chuẩn với `std::string::npos`."
        }
      ],
      applications: [
        "Lưu danh sách kề đồ thị thưa (`std::vector<std::vector<int>> adj`), nén giá trị (coordinate compression).",
        "Xử lý văn bản, tách từ, tiền xử lý chuỗi trước khi áp dụng KMP, Hash, Z-function."
      ],
      visual: {
        mode: "diagram",
        caption: "Cơ chế size vs capacity của std::vector và đánh chỉ số của std::string",
        blocks: [
          {
            type: "array",
            label: "std::vector<int> v (size = 5, capacity = 8 — dư 3 ô chờ push_back O(1))",
            cells: ["4", "9", "2", "7", "5", "·", "·", "·"],
            indices: ["0", "1", "2", "3", "4", "5", "6", "7"],
            done: [0, 1, 2, 3, 4],
            muted: [5, 6, 7],
            pointers: [{ idx: 4, text: "back()" }]
          },
          {
            type: "array",
            label: "std::string s = \"algorithm\" -> s.substr(2, 4) = \"gori\"",
            cells: ["a", "l", "g", "o", "r", "i", "t", "h", "m"],
            indices: ["0", "1", "2", "3", "4", "5", "6", "7", "8"],
            active: [2, 3, 4, 5],
            pointers: [{ idx: 2, text: "pos=2" }]
          }
        ]
      },
      code: {
        headers: "<vector>, <string>, <algorithm>",
        snippet: `// Nén giá trị (xóa trùng) trên vector bằng sort + unique
void nen_gia_tri(std::vector<int>& v) {
    std::sort(v.begin(), v.end());
    v.erase(std::unique(v.begin(), v.end()), v.end());
}

// Xây dựng xâu mới tuyến tính và tìm chuỗi con
std::string loc_chu_so(const std::string& s) {
    std::string kq;
    kq.reserve(s.size()); // Cấp phát trước tránh mở rộng nhiều lần
    for (char c : s) {
        if (c >= '0' && c <= '9') kq.push_back(c); // O(1) khấu hao
    }
    if (kq.find("2025") != std::string::npos) {
        return kq.substr(0, 4); // Cắt tối đa 4 ký tự đầu
    }
    return kq;
}`
      }
    },

    // =========================================================================
    // 4. NGĂN XẾP
    // =========================================================================
    {
      id: "ngan-xep",
      group: "linear",
      title: "Ngăn xếp",
      titleEn: "std::stack",
      complexity: "push / pop / top: O(1)",
      bounds: "N <= 10^6 (mỗi phần tử vào/ra tối đa 1 lần)",
      essence: [
        "Cấu trúc tuyến tính tuân theo nguyên tắc **LIFO** (*Last In, First Out* — vào sau ra trước): mọi thao tác thêm (`push`), xóa (`pop`) và xem (`top`) chỉ diễn ra tại một đầu gọi là **đỉnh (top)**.",
        "Bản chất `std::stack` là bộ bọc (container adapter) trên `std::deque` (hoặc `std::vector`), giấu truy cập ngẫu nhiên để đảm bảo kỷ luật LIFO.",
        "Khi duy trì tính đơn điệu tăng/giảm trong ngăn xếp (**Monotonic Stack**), mỗi phần tử vào và ra đúng 1 lần nên toàn bộ quá trình chạy trong `O(N)`."
      ],
      conditions: [
        "Dùng khi bài toán có cấu trúc lồng nhau (dấu ngoặc, lời gọi hàm, biểu thức) hoặc cần tìm phần tử gần nhất bên trái/phải lớn hơn hoặc nhỏ hơn phần tử hiện tại.",
        "Luôn kiểm tra `!st.empty()` trước khi gọi `st.top()` hoặc `st.pop()` để tránh hành vi không xác định (crash)."
      ],
      techniques: [
        {
          label: "Ngăn xếp đơn điệu (Monotonic Stack)",
          detail: "Trước khi đẩy `a[i]`, loại bỏ mọi phần tử ở đỉnh không còn khả năng trở thành đáp án (VD `a[st.top()] <= a[i]` khi tìm phần tử lớn hơn gần nhất bên trái)."
        },
        {
          label: "Lưu chỉ số thay vì giá trị",
          detail: "Đẩy chỉ số `i` vào ngăn xếp để vừa suy ra giá trị `a[i]` vừa tính được khoảng cách/độ rộng đoạn `i - st.top()`."
        },
        {
          label: "Dùng `std::vector` làm ngăn xếp",
          detail: "Khi cần duyệt lại các phần tử bên trong hoặc truy cập phần tử kề đỉnh, dùng `std::vector` với `push_back`, `pop_back`, `back()` nhanh và linh hoạt hơn."
        }
      ],
      pitfalls: [
        {
          wrong: "Gọi `st.top()` hoặc `st.pop()` khi `st.empty() == true`",
          right: "Luôn viết `while (!st.empty() && ...)` kiểm tra `!st.empty()` trước",
          note: "Điều kiện ngắn mạch `&&` đảm bảo không đọc đỉnh khi ngăn xếp rỗng."
        },
        {
          wrong: "Nhầm `st.pop()` trả về phần tử bị xóa",
          right: "`int x = st.top(); st.pop();`",
          note: "Trong C++, `pop()` có kiểu trả về `void`, phải đọc `top()` trước khi xóa."
        }
      ],
      applications: [
        "Kiểm tra dãy ngoặc hợp lệ, tính giá trị biểu thức trung tố/hậu tố (Ba Lan ngược).",
        "Tìm phần tử lớn/nhỏ hơn gần nhất, bài toán hình chữ nhật lớn nhất trong biểu đồ cột (Largest Rectangle in Histogram).",
        "Khử đệ quy cho DFS, tìm thành phần liên thông mạnh (Tarjan)."
      ],
      visual: {
        mode: "diagram",
        caption: "Cơ chế LIFO của ngăn xếp: chỉ thao tác tại đỉnh top()",
        blocks: [
          {
            type: "array",
            label: "std::stack<int> st (đáy bên trái -> đỉnh top() bên phải)",
            style: "stack",
            cells: ["12", "8", "5", "3"],
            active: [3],
            pointers: [{ idx: 3, text: "top() <- push / pop" }]
          },
          {
            type: "arrow",
            text: "Đẩy x = 7 (Monotonic giảm): pop 3 (<7), pop 5 (<7) -> đẩy 7 lên trên 8"
          },
          {
            type: "array",
            label: "Trạng thái sau khi chèn x = 7 (duy trì giảm dần)",
            style: "stack",
            cells: ["12", "8", "7"],
            done: [0, 1],
            active: [2],
            pointers: [{ idx: 2, text: "top() = 7" }]
          }
        ]
      },
      code: {
        headers: "<stack>, <vector>",
        snippet: `// Tìm chỉ số phần tử gần nhất bên trái lớn hơn a[i] (-1 nếu không có)
std::vector<int> lon_hon_trai(const std::vector<int>& a) {
    int n = static_cast<int>(a.size());
    std::vector<int> kq(n, -1);
    std::stack<int> st; // Lưu chỉ số theo thứ tự giá trị giảm dần

    for (int i = 0; i < n; ++i) {
        // Loại bỏ các phần tử <= a[i] vì không thể là đáp án về sau
        while (!st.empty() && a[st.top()] <= a[i]) {
            st.pop();
        }
        if (!st.empty()) kq[i] = st.top();
        st.push(i);
    }
    return kq;
}`
      }
    },

    // =========================================================================
    // 5. HÀNG ĐỢI & DEQUE
    // =========================================================================
    {
      id: "hang-doi-deque",
      group: "linear",
      title: "Hàng đợi & Deque",
      titleEn: "std::queue & std::deque",
      complexity: "Đầu / Cuối: O(1)",
      bounds: "N <= 10^6",
      essence: [
        "**`std::queue`** tuân theo nguyên tắc **FIFO** (*First In, First Out* — vào trước ra trước): thêm ở cuối (`push`), lấy/xóa ở đầu (`front`, `pop`) đều `O(1)`.",
        "**`std::deque`** (Double-Ended Queue) tổng quát hóa hàng đợi, cho phép thêm và xóa `O(1)` ở **cả hai đầu** (`push_front`, `push_back`, `pop_front`, `pop_back`) đồng thời hỗ trợ truy cập chỉ số `[i]` trong `O(1)`.",
        "Kết hợp `deque` với tính đơn điệu (**Monotonic Deque**) cho phép tìm `min`/`max` trên mọi cửa sổ trượt độ dài `k` trong `O(N)`."
      ],
      conditions: [
        "Dùng `std::queue` khi cần xử lý tuần tự theo lớp/thời gian đến (điển hình là duyệt rộng BFS).",
        "Dùng `std::deque` khi cần loại phần tử hết hạn ở đầu (`pop_front`) và loại phần tử kém tối ưu ở cuối (`pop_back`), hoặc đẩy trọng số `0` lên đầu và `1` xuống cuối (0-1 BFS)."
      ],
      table: {
        headers: ["Cấu trúc", "Thao tác đầu", "Thao tác cuối", "Truy cập `[i]`"],
        rows: [
          ["`std::queue`", "`front()`, `pop()` — `O(1)`", "`back()`, `push()` — `O(1)`", "Không"],
          ["`std::deque`", "`front()`, `push_front()`, `pop_front()` — `O(1)`", "`back()`, `push_back()`, `pop_back()` — `O(1)`", "Có — `O(1)`"]
        ]
      },
      techniques: [
        {
          label: "Hàng đợi đơn điệu (Sliding Window Min/Max)",
          detail: "Lưu chỉ số vào `deque`: xóa đầu nếu `dq.front() <= i - k` (ra khỏi cửa sổ); xóa cuối khi `a[dq.back()] >= a[i]` (kém hơn và cũ hơn); `a[dq.front()]` luôn là `min` cửa sổ."
        },
        {
          label: "0-1 BFS",
          detail: "Đồ thị cạnh trọng số `{0, 1}`: cạnh `0` đẩy vào `push_front`, cạnh `1` đẩy vào `push_back` → tìm đường đi ngắn nhất trong `O(V + E)`."
        }
      ],
      pitfalls: [
        {
          wrong: "Không xóa phần tử hết hạn khỏi đầu `deque` trong cửa sổ trượt",
          right: "Kiểm tra `if (!dq.empty() && dq.front() <= i - k) dq.pop_front();`",
          note: "Phần tử `front()` có thể đã nằm ngoài đoạn `[i - k + 1 .. i]`."
        },
        {
          wrong: "Tạo hàng trăm nghìn `std::deque` nhỏ (VD mảng `deque[MAXN]`)",
          right: "Ưu tiên `std::vector` nếu cần nhiều danh sách nhỏ",
          note: "Mỗi `std::deque` cấp phát sẵn khối đệm lớn hơn nhiều so với `std::vector` rỗng, dễ tốn RAM."
        }
      ],
      applications: [
        "Duyệt theo chiều rộng (BFS) tìm đường đi ngắn nhất trên đồ thị không trọng số, thuật toán Kahn sắp xếp topo.",
        "Tìm `min`/`max` trên đoạn trượt độ dài `k`, tối ưu quy hoạch động dạng `dp[i] = min(dp[j]) + c` với `i - k <= j < i`.",
        "0-1 BFS trên lưới/đồ thị hai mức trọng số."
      ],
      visual: {
        mode: "diagram",
        caption: "So sánh hàng đợi một chiều (FIFO) và hàng đợi hai đầu (Deque)",
        blocks: [
          {
            type: "array",
            label: "std::queue (FIFO): pop() ở front, push() ở back",
            style: "queue",
            cells: ["u=1", "u=2", "u=5", "u=7"],
            active: [0],
            done: [3],
            pointers: [
              { idx: 0, text: "front / pop" },
              { idx: 3, text: "back / push" }
            ]
          },
          {
            type: "array",
            label: "std::deque (hai đầu): thêm/xóa O(1) cả front và back",
            style: "deque",
            cells: ["idx 2 (val=3)", "idx 4 (val=5)", "idx 5 (val=8)"],
            active: [0, 2],
            pointers: [
              { idx: 0, text: "pop_front (hết hạn)" },
              { idx: 2, text: "pop_back / push_back" }
            ]
          }
        ]
      },
      code: {
        headers: "<deque>, <vector>",
        snippet: `// Tìm giá trị nhỏ nhất của mọi đoạn con độ dài k trong O(N)
std::vector<int> min_cua_so(const std::vector<int>& a, int k) {
    int n = static_cast<int>(a.size());
    std::vector<int> kq;
    std::deque<int> dq; // Lưu chỉ số theo thứ tự giá trị tăng dần

    for (int i = 0; i < n; ++i) {
        // Loại bỏ phần tử cuối >= a[i] vì không thể làm min về sau
        while (!dq.empty() && a[dq.back()] >= a[i]) dq.pop_back();
        dq.push_back(i);

        // Loại bỏ phần tử đầu nếu đã trượt ra khỏi đoạn [i-k+1..i]
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) kq.push_back(a[dq.front()]);
    }
    return kq;
}`
      }
    },

    // =========================================================================
    // 6. HÀNG ĐỢI ƯU TIÊN (HEAP)
    // =========================================================================
    {
      id: "heap-priority-queue",
      group: "linear",
      title: "Hàng đợi ưu tiên (Heap)",
      titleEn: "std::priority_queue",
      complexity: "top O(1) | push / pop O(log N)",
      bounds: "N <= 10^6",
      essence: [
        "**Binary Heap** là cây nhị phân hoàn chỉnh thỏa tính chất đống: mọi nút cha luôn lớn hơn hoặc bằng các nút con (**Max-Heap**) hoặc nhỏ hơn hoặc bằng (**Min-Heap**).",
        "Nhờ tính hoàn chỉnh, cây lưu phẳng gọn gàng trong mảng liên tiếp `h[0..n-1]`: nút `i` có con trái `2*i + 1`, con phải `2*i + 2`, cha `(i - 1) / 2`.",
        "`std::priority_queue` trong C++ mặc định là **Max-Heap**, cho phép lấy phần tử lớn nhất trong `O(1)` và thêm/xóa đỉnh trong `O(log N)`."
      ],
      conditions: [
        "Dùng khi cần liên tục chèn phần tử mới và trích xuất phần tử lớn nhất hoặc nhỏ nhất hiện tại.",
        "Không hỗ trợ tìm kiếm hay xóa một phần tử bất kỳ ở giữa trong `O(log N)` trực tiếp; nếu cần xóa phần tử tùy ý, dùng **xóa lười (lazy deletion)** hoặc chuyển sang `std::multiset`."
      ],
      techniques: [
        {
          label: "Khai báo Min-Heap",
          detail: "`std::priority_queue<int, std::vector<int>, std::greater<int>> pq;` (cần `<queue>`, `<vector>`, `<functional>`)."
        },
        {
          label: "Comparator tùy chỉnh cho struct",
          detail: "Định nghĩa `struct cmp` với `operator()(const T& a, const T& b)`: trả về `true` khi `a` có độ ưu tiên **thấp hơn** `b` (ngược chiều với `std::sort`)."
        },
        {
          label: "Xóa lười (Lazy Deletion)",
          detail: "Dùng thêm 1 heap lưu các phần tử đã đánh dấu xóa (hoặc kiểm tra trạng thái lạc hậu như `d > dist[u]` trong Dijkstra): chỉ loại bỏ khi chúng trồi lên `top()`."
        },
        {
          label: "Kỹ thuật hai Heap tìm trung vị",
          detail: "Duy trì một Max-Heap cho nửa nhỏ và một Min-Heap cho nửa lớn sao cho chênh lệch kích thước `<= 1` → đọc trung vị động trong `O(1)`."
        }
      ],
      pitfalls: [
        {
          wrong: "Nghĩ `cmp(a, b)` trả `true` nghĩa là `a` lên đỉnh trước",
          right: "`cmp(a, b) == true` nghĩa là `a` nằm **dưới** `b` (`b` ưu tiên cao hơn)",
          note: "Chiều so sánh của `priority_queue` ngược với `std::sort`: `std::less` tạo Max-Heap, `std::greater` tạo Min-Heap."
        },
        {
          wrong: "Không bỏ qua bản ghi cũ trong Dijkstra trên `priority_queue`",
          right: "`if (d != dist[u]) continue;` ngay sau khi `pop()`",
          note: "Vì không giảm khóa trực tiếp, một đỉnh có thể được đẩy nhiều lần; bỏ qua bản cũ giữ độ phức tạp `O((V + E) log V)`."
        }
      ],
      applications: [
        "Thuật toán Dijkstra tìm đường đi ngắn nhất, thuật toán Prim tìm cây khung nhỏ nhất.",
        "Bài toán tham lam: nối dây chi phí nhỏ nhất (Huffman), lập lịch công việc theo hạn chót, gộp `k` dãy đã sắp xếp.",
        "Tìm trung vị trực tuyến (running median) với cặp Max-Heap + Min-Heap."
      ],
      visual: {
        mode: "diagram",
        caption: "Cây Max-Heap (cha >= con) và biểu diễn tương ứng trên mảng liên tiếp",
        blocks: [
          {
            type: "tree",
            width: 560,
            height: 220,
            nodes: [
              { id: "n0", x: 280, y: 40, label: "50", sub: "idx 0", state: "active" },
              { id: "n1", x: 160, y: 110, label: "30", sub: "idx 1" },
              { id: "n2", x: 400, y: 110, label: "40", sub: "idx 2" },
              { id: "n3", x: 100, y: 180, label: "10", sub: "idx 3" },
              { id: "n4", x: 220, y: 180, label: "20", sub: "idx 4" },
              { id: "n5", x: 340, y: 180, label: "15", sub: "idx 5" }
            ],
            edges: [
              { from: "n0", to: "n1", state: "active" },
              { from: "n0", to: "n2", state: "active" },
              { from: "n1", to: "n3" },
              { from: "n1", to: "n4" },
              { from: "n2", to: "n5" }
            ]
          },
          {
            type: "array",
            label: "Mảng lưu trữ ngầm (con của i tại 2i+1 và 2i+2)",
            cells: ["50", "30", "40", "10", "20", "15"],
            indices: ["0", "1", "2", "3", "4", "5"],
            active: [0],
            pointers: [{ idx: 0, text: "top()" }]
          }
        ]
      },
      code: {
        headers: "<queue>, <vector>, <functional>",
        snippet: `// Max-Heap mặc định và Min-Heap cho số nguyên
std::priority_queue<int> max_pq;
std::priority_queue<int, std::vector<int>, std::greater<int>> min_pq;

// Comparator tùy chỉnh: ưu tiên phần tử có chi phí w nhỏ hơn
struct trang_thai {
    long long dist;
    int u;
};

struct cmp_min {
    bool operator()(const trang_thai& a, const trang_thai& b) const {
        return a.dist > b.dist; // a xếp dưới b nếu a.dist lớn hơn
    }
};

std::priority_queue<trang_thai, std::vector<trang_thai>, cmp_min> pq;`
      }
    },

    // =========================================================================
    // 7. TẬP HỢP & ÁNH XẠ
    // =========================================================================
    {
      id: "set-map",
      group: "assoc",
      title: "Tập hợp & Ánh xạ",
      titleEn: "std::set & std::map",
      complexity: "Chèn / Xóa / Tìm: O(log N)",
      bounds: "N <= 5*10^5 (hằng số cây lớn hơn mảng)",
      essence: [
        "`std::set`, `std::multiset`, `std::map` được cài đặt bằng **cây tìm kiếm nhị phân tự cân bằng (Red-Black Tree)**, duy trì khóa luôn có thứ tự tăng dần nên chèn, xóa, tìm kiếm, `lower_bound` đều đảm bảo **`O(log N)`** trong mọi trường hợp.",
        "Khác biệt cốt lõi: `set` lưu khóa duy nhất; `multiset` cho phép khóa trùng lặp; `map` lưu cặp `key -> value` ánh xạ duy nhất theo `key`.",
        "`std::unordered_map` / `std::unordered_set` dùng bảng băm có tốc độ trung bình `O(1)` không thứ tự, nhưng có thể suy biến về `O(N)` nếu xảy ra đụng độ băm."
      ],
      conditions: [
        "Dùng `set`/`map` khi miền giá trị lớn (không thể lập mảng đếm trực tiếp), khóa không phải số nguyên (`string`, `pair`), hoặc cần tìm kiếm có thứ tự (`lower_bound`, phần tử nhỏ/lớn nhất).",
        "Iterator của `set`/`map` là bidirectional (chỉ tiến/lùi từng bước `++it`, `--it`), không hỗ trợ cộng trừ nhảy cóc `it + k`."
      ],
      table: {
        headers: ["Cấu trúc", "Khóa trùng", "Thứ tự", "Độ phức tạp", "Khi nên chọn"],
        rows: [
          ["`std::set<T>`", "Không", "Tăng dần", "`O(log N)`", "Tập động không trùng, cần `lower_bound`"],
          ["`std::multiset<T>`", "Có", "Tăng dần", "`O(log N)`", "Tập động có trùng, hỗ trợ xóa 1 bản sao"],
          ["`std::map<K, V>`", "Không", "Tăng dần theo `K`", "`O(log N)`", "Đếm tần suất / ánh xạ khi miền `K` lớn"],
          ["`std::unordered_map<K, V>`", "Không", "Không", "`O(1)` TB / `O(N)` xấu", "Ánh xạ nhanh không cần thứ tự (cần custom hash khi khóa dễ đụng độ)"]
        ]
      },
      techniques: [
        {
          label: "Tìm kiếm nhị phân nội tại",
          detail: "Dùng hàm thành viên `s.lower_bound(x)` (trả về iterator đầu tiên `>= x`) và `s.upper_bound(x)` (`> x`) trong `O(log N)`."
        },
        {
          label: "Xóa đúng 1 phần tử trong `multiset`",
          detail: "Tìm iterator trước rồi xóa: `auto it = ms.find(x); if (it != ms.end()) ms.erase(it);`."
        },
        {
          label: "Kiểm tra tồn tại khóa trong `map`",
          detail: "Dùng `mp.find(k) != mp.end()` hoặc `mp.count(k)` thay vì kiểm tra `mp[k]`."
        },
        {
          label: "Lấy phần tử lớn nhất",
          detail: "`*s.rbegin()` hoặc `*std::prev(s.end())` (khi `!s.empty()`) trong `O(1)`."
        }
      ],
      pitfalls: [
        {
          wrong: "`ms.erase(val);` trên `std::multiset`",
          right: "`auto it = ms.find(val); if (it != ms.end()) ms.erase(it);`",
          note: "`ms.erase(val)` xóa **tất cả** mọi phần tử có giá trị `val`; truyền iterator chỉ xóa đúng 1 phần tử."
        },
        {
          wrong: "`if (mp[k] == 0)` để kiểm tra khóa `k` có tồn tại không",
          right: "`if (mp.find(k) == mp.end())`",
          note: "Toán tử `mp[k]` tự động chèn thêm cặp `(k, 0)` vào `map` nếu `k` chưa có, làm tăng kích thước và tốn bộ nhớ."
        },
        {
          wrong: "`std::lower_bound(s.begin(), s.end(), x)`",
          right: "`s.lower_bound(x)`",
          note: "`std::lower_bound` trên iterator không ngẫu nhiên chạy `O(N)` thay vì `O(log N)`."
        }
      ],
      applications: [
        "Đếm tần suất, gom nhóm theo khóa lớn (`<= 10^18`) hoặc khóa kiểu `std::string`, `std::pair`.",
        "Duy trì tập đoạn rời nhau, tìm phần tử gần nhất `>= x` hoặc `<= x` trong các bài toán tham lam/quét đường thẳng (sweep line).",
        "Thay thế Heap khi cần đồng thời lấy `min`, lấy `max` và xóa phần tử bất kỳ."
      ],
      visual: {
        mode: "diagram",
        caption: "Cây tìm kiếm nhị phân cân bằng (BST): nút trái < cha < nút phải",
        blocks: [
          {
            type: "tree",
            width: 560,
            height: 220,
            nodes: [
              { id: "n20", x: 280, y: 40, label: "20", state: "active" },
              { id: "n10", x: 160, y: 110, label: "10" },
              { id: "n35", x: 400, y: 110, label: "35", state: "active" },
              { id: "n5", x: 100, y: 180, label: "5" },
              { id: "n15", x: 220, y: 180, label: "15" },
              { id: "n28", x: 340, y: 180, label: "28", sub: "kq", state: "done" },
              { id: "n42", x: 460, y: 180, label: "42" }
            ],
            edges: [
              { from: "n20", to: "n10", label: "<" },
              { from: "n20", to: "n35", label: ">", state: "active" },
              { from: "n10", to: "n5" },
              { from: "n10", to: "n15" },
              { from: "n35", to: "n28", label: "<", state: "active" },
              { from: "n35", to: "n42" }
            ]
          },
          {
            type: "arrow",
            text: "s.lower_bound(25): 25 > 20 (sang phải) -> 25 < 35 (lưu ứng viên 35, sang trái) -> 25 < 28 => trả về 28"
          }
        ]
      },
      code: {
        headers: "<set>, <map>",
        snippet: `// Tìm phần tử nhỏ nhất >= x trong std::set (O(log N))
int tim_khong_nho_hon(const std::set<int>& s, int x) {
    auto it = s.lower_bound(x);
    if (it == s.end()) return -1;
    return *it;
}

// Xóa đúng 1 bản sao của x trong std::multiset
void xoa_mot_lan(std::multiset<int>& ms, int x) {
    auto it = ms.find(x);
    if (it != ms.end()) ms.erase(it);
}

// Kiểm tra khóa trong std::map mà không tự tạo phần tử rỗng
int lay_tan_suat(const std::map<long long, int>& mp, long long k) {
    auto it = mp.find(k);
    return (it == mp.end()) ? 0 : it->second;
}`
      }
    },

    // =========================================================================
    // 8. DSU (CÁC TẬP RỜI NHAU) — VISUAL MODE: STEPS
    // =========================================================================
    {
      id: "dsu",
      group: "advanced",
      title: "Các tập rời nhau",
      titleEn: "Disjoint Set Union (DSU)",
      complexity: "Khấu hao O(alpha(N)) ≈ O(1)",
      bounds: "N, Q <= 10^6",
      essence: [
        "Quản lý một phân hoạch các phần tử thành nhiều **tập hợp rời nhau**, hỗ trợ 2 thao tác chính: tìm đại diện tập chứa `u` (`find`) và hợp nhất 2 tập chứa `u, v` (`union`).",
        "Mỗi tập biểu diễn bằng một cây có hướng trỏ về nút **gốc đại diện** qua mảng cha `par[]`. Mẹo gọn: lưu số âm `-sz` tại gốc để đồng thời lưu kích thước tập.",
        "Kết hợp 2 tối ưu **nén đường đi (Path Compression)** khi tìm gốc và **gộp theo kích thước (Union by Size)** giữ cây gần như phẳng, độ phức tạp khấu hao `O(alpha(N))` (hàm Ackermann ngược `<= 4`)."
      ],
      conditions: [
        "Phù hợp cho bài toán thêm cạnh / hợp nhất tăng dần (không tách tập trực tiếp).",
        "Nếu bài toán có thao tác xóa cạnh (tách tập), thường xử lý ngoại tuyến bằng cách **đảo ngược thứ tự truy vấn** để biến xóa thành thêm."
      ],
      techniques: [
        {
          label: "Nén đường đi (Path Compression)",
          detail: "Trong hàm `dsu_tim(u)`: gán trực tiếp `par[u] = dsu_tim(par[u])` để mọi nút dọc đường đi nối thẳng vào gốc."
        },
        {
          label: "Gộp theo kích thước (Union by Size)",
          detail: "Luôn gắn gốc của cây có kích thước nhỏ hơn vào gốc của cây lớn hơn (`if (par[u] > par[v]) std::swap(u, v);` vì lưu `-sz`)."
        },
        {
          label: "Lưu thông tin phụ tại nút gốc",
          detail: "Có thể bảo trì thêm tổng trọng số, giá trị lớn nhất, hoặc chẵn lẻ khoảng cách tới gốc ngay trên từng tập hợp."
        }
      ],
      pitfalls: [
        {
          wrong: "Quên kiểm tra `if (u == v) return false;` trước khi cộng kích thước",
          right: "Luôn thoát sớm nếu `u == v` (đã cùng một tập)",
          note: "Nếu không thoát sớm, `par[u] += par[v]` sẽ tự nhân đôi kích thước và tạo chu trình `par[u] = u` gây lặp vô hạn."
        },
        {
          wrong: "So sánh `par[u] == par[v]` để kiểm tra cùng tập",
          right: "Luôn gọi `dsu_tim(u) == dsu_tim(v)`",
          note: "`par[u]` có thể chưa được nén về gốc mới nhất sau các lần gộp."
        }
      ],
      applications: [
        "Thuật toán Kruskal tìm cây khung nhỏ nhất (MST).",
        "Kiểm tra tính liên thông động, đếm số thành phần liên thông, phát hiện chu trình đồ thị vô hướng.",
        "Xử lý truy vấn xóa cạnh bằng cách duyệt ngược thời gian; gộp tập đoạn tô màu."
      ],
      visual: {
        mode: "steps",
        caption: "Mô phỏng DSU trên 5 đỉnh: gộp theo kích thước và nén đường đi",
        steps: [
          {
            title: "Bước 1: Khởi tạo 5 tập rời nhau",
            note: "Mỗi đỉnh là một gốc riêng có kích thước `1`, nên `par[i] = -1` (giá trị âm biểu thị gốc và `-par[i]` là kích thước).",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 170,
                directed: true,
                nodes: [
                  { id: "1", x: 80, y: 85, label: "1", sub: "sz=1" },
                  { id: "2", x: 180, y: 85, label: "2", sub: "sz=1" },
                  { id: "3", x: 280, y: 85, label: "3", sub: "sz=1" },
                  { id: "4", x: 380, y: 85, label: "4", sub: "sz=1" },
                  { id: "5", x: 480, y: 85, label: "5", sub: "sz=1" }
                ],
                edges: []
              },
              {
                type: "array",
                label: "Mảng par[1..5]",
                cells: ["-1", "-1", "-1", "-1", "-1"],
                indices: ["1", "2", "3", "4", "5"]
              }
            ]
          },
          {
            title: "Bước 2: Thực hiện ghep(1, 2) và ghep(3, 4)",
            note: "Hai cặp cùng kích thước `1`: gắn `2 -> 1` (`par[1] = -2`) và gắn `4 -> 3` (`par[3] = -2`).",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 200,
                directed: true,
                nodes: [
                  { id: "1", x: 120, y: 50, label: "1", sub: "sz=2", state: "done" },
                  { id: "2", x: 190, y: 150, label: "2", state: "active" },
                  { id: "3", x: 295, y: 50, label: "3", sub: "sz=2", state: "done" },
                  { id: "4", x: 365, y: 150, label: "4", state: "active" },
                  { id: "5", x: 475, y: 100, label: "5", sub: "sz=1" }
                ],
                edges: [
                  { from: "2", to: "1", state: "active" },
                  { from: "4", to: "3", state: "active" }
                ]
              },
              {
                type: "array",
                label: "Mảng par[1..5]",
                cells: ["-2", "1", "-2", "3", "-1"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0, 2],
                active: [1, 3]
              }
            ]
          },
          {
            title: "Bước 3: Thực hiện ghep(2, 4) rồi ghep(1, 5)",
            note: "`ghep(2, 4)` tìm gốc `1` và `3` rồi gắn `3 -> 1` (`sz=4`); tiếp theo `ghep(1, 5)` gắn cây nhỏ `5 -> 1` (`sz=5`). Lúc này `4` vẫn trỏ `3`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 215,
                directed: true,
                nodes: [
                  { id: "1", x: 280, y: 40, label: "1", sub: "sz=5", state: "done" },
                  { id: "2", x: 125, y: 112, label: "2" },
                  { id: "3", x: 355, y: 112, label: "3", state: "active" },
                  { id: "5", x: 470, y: 112, label: "5" },
                  { id: "4", x: 355, y: 182, label: "4", state: "active" }
                ],
                edges: [
                  { from: "2", to: "1" },
                  { from: "3", to: "1", state: "active" },
                  { from: "5", to: "1" },
                  { from: "4", to: "3", state: "active" }
                ]
              },
              {
                type: "array",
                label: "Mảng par[1..5] (par[4] = 3 chưa nén)",
                cells: ["-5", "1", "1", "3", "1"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0],
                active: [2, 3]
              }
            ]
          },
          {
            title: "Bước 4: Gọi dsu_tim(4) — Nén đường đi",
            note: "Đi theo đường `4 -> 3 -> 1` thấy gốc `1`, đệ quy quay lui gán thẳng `par[4] = 1`. Các lần tìm `4` sau chỉ mất 1 bước.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 205,
                directed: true,
                nodes: [
                  { id: "1", x: 280, y: 42, label: "1", sub: "gốc", state: "done" },
                  { id: "2", x: 95, y: 162, label: "2" },
                  { id: "3", x: 205, y: 162, label: "3" },
                  { id: "4", x: 355, y: 162, label: "4", state: "active" },
                  { id: "5", x: 465, y: 162, label: "5" }
                ],
                edges: [
                  { from: "2", to: "1" },
                  { from: "3", to: "1" },
                  { from: "4", to: "1", label: "nén", state: "active" },
                  { from: "5", to: "1" }
                ]
              },
              {
                type: "array",
                label: "Mảng par[1..5] sau khi nén",
                cells: ["-5", "1", "1", "1", "1"],
                indices: ["1", "2", "3", "4", "5"],
                done: [0],
                active: [3]
              }
            ]
          }
        ]
      },
      code: {
        headers: "<algorithm>",
        snippet: `const int MAXN = 200005;
int par[MAXN]; // Nếu < 0 là gốc với kích thước -par[u]; nếu > 0 là cha

void dsu_khoi_tao(int n) {
    for (int i = 1; i <= n; ++i) par[i] = -1;
}

// Tìm gốc đại diện kèm nén đường đi
int dsu_tim(int u) {
    return (par[u] < 0) ? u : (par[u] = dsu_tim(par[u]));
}

// Gộp hai tập chứa u và v theo kích thước
bool dsu_ghep(int u, int v) {
    u = dsu_tim(u);
    v = dsu_tim(v);
    if (u == v) return false;
    if (par[u] > par[v]) std::swap(u, v); // Đảm bảo cây u lớn hơn
    par[u] += par[v];
    par[v] = u;
    return true;
}`
      }
    },

    // =========================================================================
    // 9. CÂY CHỈ SỐ NHỊ PHÂN (FENWICK TREE / BIT) — VISUAL MODE: STEPS
    // =========================================================================
    {
      id: "fenwick-tree",
      group: "advanced",
      title: "Cây chỉ số nhị phân",
      titleEn: "Fenwick Tree (BIT)",
      complexity: "Cập nhật / Truy vấn: O(log N)",
      bounds: "N, Q <= 10^6 | Bộ nhớ O(N)",
      essence: [
        "Mọi số nguyên dương `i` đều tách được thành tổng các lũy thừa của `2`. Trong BIT, ô `bit[i]` lưu tổng đoạn kết thúc tại `i` có độ dài bằng bit `1` thấp nhất của `i`: **`lsb(i) = i & -i`**, tức đoạn `[i - (i & -i) + 1 .. i]`.",
        "**Cập nhật điểm** tại `i`: cộng `val` vào tất cả các đoạn chứa `i` bằng bước nhảy tiến **`i += i & -i`** (`<= n`).",
        "**Truy vấn tổng tiền tố** `[1..i]`: cộng dồn `bit[i]` và nhảy lùi **`i -= i & -i`** (`> 0`). Độ dài chỉ tối đa `log2(N)` bước, code cực gọn và hằng số chạy rất nhỏ."
      ],
      conditions: [
        "Bắt buộc đánh chỉ số **`1`-based** (`1..n`) vì `0 & -0 == 0` sẽ gây vòng lặp vô hạn.",
        "Chỉ dùng trực tiếp cho truy vấn đoạn `[l..r]` khi phép toán có **nghịch đảo** (tổng `tong(r) - tong(l - 1)`, XOR `xor(r) ^ xor(l - 1)`). Với `min`/`max` đoạn bất kỳ nên dùng Segment Tree."
      ],
      techniques: [
        {
          label: "Tổng đoạn `[l..r]`",
          detail: "Tính `tong_tien_to(r) - tong_tien_to(l - 1)` trong `O(log N)`."
        },
        {
          label: "Cập nhật đoạn – Truy vấn điểm",
          detail: "Lưu mảng hiệu trên BIT: cộng `+val` vào `[l..r]` tương ứng `cap_nhat(l, +val)` và `cap_nhat(r + 1, -val)`; giá trị tại `i` là `tong_tien_to(i)`."
        },
        {
          label: "Binary Lifting trên BIT (`O(log N)`)",
          detail: "Tìm vị trí nhỏ nhất có tổng tiền tố `>= k` (tìm phần tử thứ `k` trong tập động) bằng cách đi từ bit cao nhất xuống bit thấp nhất mà không cần tìm kiếm nhị phân ngoài (`O(log^2 N)`)."
        }
      ],
      pitfalls: [
        {
          wrong: "Truyền chỉ số `pos = 0` vào `cap_nhat(0, val)`",
          right: "Đảm bảo mọi chỉ số luôn thuộc `[1..n]` (nếu có giá trị `0`, dịch `+1`)",
          note: "`0 & -0 == 0` làm vòng `for (int i = 0; i <= n; i += i & -i)` lặp vô hạn (TLE)."
        },
        {
          wrong: "Dùng `int bit[MAXN]` khi tổng vượt `2*10^9`",
          right: "Dùng `long long bit[MAXN]`",
          note: "Tổng tiền tố dễ tràn 32-bit dù từng phần tử thuộc kiểu `int`."
        }
      ],
      applications: [
        "Đếm số cặp nghịch thế (inversions), đếm phần tử nhỏ hơn trong dãy kết hợp nén tọa độ.",
        "Cập nhật điểm và tính tổng đoạn động, tìm phần tử đứng thứ `k` trong tập động.",
        "Tối ưu chuyển trạng thái quy hoạch động 1D (VD đếm dãy con tăng dài nhất — LIS)."
      ],
      visual: {
        mode: "steps",
        caption: "Cấu trúc đoạn quản lý của BIT[1..8], bước nhảy cập nhật (+= i & -i) và truy vấn (-= i & -i)",
        steps: [
          {
            title: "Bước 1: Phạm vi quản lý của từng nút bit[i]",
            note: "Mỗi `bit[i]` quản lý đúng `i & -i` phần tử kết thúc tại `i` (VD `bit[4]` quản lý `[1..4]`, `bit[6]` quản lý `[5..6]`, `bit[8]` quản lý `[1..8]`).",
            blocks: [
              {
                type: "array",
                label: "Đoạn mà bit[1..8] phụ trách (độ dài = i & -i)",
                cells: ["[1..1]", "[1..2]", "[3..3]", "[1..4]", "[5..5]", "[5..6]", "[7..7]", "[1..8]"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8"],
                active: [3, 5, 7]
              }
            ]
          },
          {
            title: "Bước 2: Cập nhật điểm cap_nhat(3, +5) — bắt đầu tại i = 3",
            note: "Cộng `+5` vào `bit[3]` (`3 = 011₂`, `3 & -3 = 1`). Nhảy sang nút cha chứa nó: `i = 3 + 1 = 4`.",
            blocks: [
              {
                type: "array",
                label: "bit[1..8] — cộng +5 vào bit[3]",
                cells: ["[1..1]", "[1..2]", "+5", "[1..4]", "[5..5]", "[5..6]", "[7..7]", "[1..8]"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8"],
                active: [2],
                pointers: [{ idx: 2, text: "i = 3" }]
              },
              {
                type: "arrow",
                text: "i = 3 (011₂) -> lsb = 1 -> nhảy sang 3 + 1 = 4 (100₂)"
              }
            ]
          },
          {
            title: "Bước 3: Lan truyền lên các nút cha i = 4 và i = 8",
            note: "Cộng `+5` vào `bit[4]` (`4 + 4 = 8`) rồi cộng `+5` vào `bit[8]` (`8 + 8 = 16 > 8`, dừng). Mọi đoạn chứa vị trí `3` đều đã được cập nhật.",
            blocks: [
              {
                type: "array",
                label: "bit[1..8] — hoàn tất cập nhật vị trí 3",
                cells: ["[1..1]", "[1..2]", "+5", "+5", "[5..5]", "[5..6]", "[7..7]", "+5"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8"],
                done: [2],
                active: [3, 7],
                pointers: [
                  { idx: 3, text: "i = 4" },
                  { idx: 7, text: "i = 8" }
                ]
              },
              {
                type: "arrow",
                text: "4 (100₂) + 4 = 8 (1000₂) -> 8 + 8 = 16 > 8 (dừng)"
              }
            ]
          },
          {
            title: "Bước 4: Truy vấn tổng tiền tố tong_tien_to(7)",
            note: "Tách `[1..7]` thành 3 đoạn rời nhau theo bước nhảy `i -= i & -i`: `7 -> 6 -> 4 -> 0`, tương ứng `[7..7] + [5..6] + [1..4]`.",
            blocks: [
              {
                type: "array",
                label: "Các nút được cộng khi tính tong_tien_to(7)",
                cells: ["[1..1]", "[1..2]", "[3..3]", "[1..4]", "[5..5]", "[5..6]", "[7..7]", "[1..8]"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8"],
                done: [3, 5, 6],
                pointers: [
                  { idx: 6, text: "1: bit[7]" },
                  { idx: 5, text: "2: bit[6]" },
                  { idx: 3, text: "3: bit[4]" }
                ]
              },
              {
                type: "arrow",
                text: "7 (111₂) -> 6 (110₂) -> 4 (100₂) -> 0  =>  tong(7) = bit[7] + bit[6] + bit[4]"
              }
            ]
          }
        ]
      },
      code: {
        snippet: `const int MAXN = 200005;
long long bit[MAXN];
int n;

// Cộng thêm val vào phần tử vị trí pos (1-based)
void cap_nhat(int pos, long long val) {
    for (int i = pos; i <= n; i += i & -i) {
        bit[i] += val;
    }
}

// Tính tổng tiền tố đoạn [1..pos]
long long tong_tien_to(int pos) {
    long long tong = 0;
    for (int i = pos; i > 0; i -= i & -i) {
        tong += bit[i];
    }
    return tong;
}

// Tính tổng đoạn [l..r]
long long tong_doan(int l, int r) {
    return tong_tien_to(r) - tong_tien_to(l - 1);
}`
      }
    },

    // =========================================================================
    // 10. CÂY PHÂN ĐOẠN (SEGMENT TREE) — VISUAL MODE: STEPS
    // =========================================================================
    {
      id: "segment-tree",
      group: "advanced",
      title: "Cây phân đoạn",
      titleEn: "Segment Tree",
      complexity: "Dựng O(N) | Cập nhật & Truy vấn O(log N)",
      bounds: "N, Q <= 2*10^5..5*10^5 | Bộ nhớ 4*N",
      essence: [
        "Cây nhị phân chia đôi liên tiếp mảng `[1..N]`: nút `id` quản lý `[l..r]`, con trái `id * 2` quản lý `[l..mid]`, con phải `id * 2 + 1` quản lý `[mid + 1..r]`.",
        "Mỗi nút lưu thông tin tổng hợp của đoạn nó quản lý (tổng, `min`, `max`, `gcd`, đoạn con có tổng lớn nhất...). Mọi đoạn truy vấn `[u..v]` đều phủ được bởi tối đa `O(log N)` nút trên cây.",
        "Khi cần **cập nhật cả một đoạn `[u..v]`** trong `O(log N)`, bổ sung kỹ thuật **Lazy Propagation**: lưu tác động trì hoãn `lazy[id]` tại nút cha và chỉ đẩy xuống 2 con (`push_down`) khi thật sự cần đi sâu hơn."
      ],
      conditions: [
        "Áp dụng được cho mọi phép toán có tính **kết hợp** (không cần tính nghịch đảo như BIT).",
        "Cấp phát mảng cây tối thiểu **`4 * MAXN`** phần tử để không bao giờ tràn chỉ số nút."
      ],
      techniques: [
        {
          label: "Ba trường hợp truy vấn `[u..v]` tại nút `[l..r]`",
          detail: "(1) Không giao (`v < l || r < u`) → trả phần tử trung hòa (`0` với tổng, `+INF` với `min`); (2) Nằm trọn (`u <= l && r <= v`) → trả `st[id]` ngay; (3) Giao một phần → rẽ xuống 2 con rồi gộp kết quả."
        },
        {
          label: "Lazy Propagation (cập nhật đoạn)",
          detail: "Khi `[l..r]` nằm trọn trong `[u..v]`, cập nhật ngay `st[id]` và ghi nhớ vào `lazy[id]` rồi dừng; trước khi gọi đệ quy xuống con, gọi `day_xuong(id, l, r)` để truyền `lazy[id]` sang `2*id` và `2*id+1`."
        },
        {
          label: "Lưu `struct` tại mỗi nút",
          detail: "Với bài toán phức tạp (VD tổng đoạn con liên tiếp lớn nhất trong `[u..v]`), mỗi nút lưu 4 trường `(sum, pref, suff, best)` và viết hàm `gop(trai, phai)`."
        }
      ],
      pitfalls: [
        {
          wrong: "Khai báo `st[2 * MAXN]` cho cây đệ quy",
          right: "Luôn khai báo `st[4 * MAXN]`",
          note: "Với `N` không phải lũy thừa của `2`, chỉ số nút lá lớn nhất có thể vượt `2 * N` và tiến sát `4 * N`."
        },
        {
          wrong: "Quên đẩy `lazy` trước khi rẽ xuống con trong cả `cap_nhat` lẫn `truy_van`",
          right: "Gọi `day_xuong(id, l, r)` trước mọi nhánh đệ quy xuống `2*id` và `2*id+1`",
          note: "Thiếu `day_xuong` ở hàm truy vấn khiến các nút con đọc dữ liệu cũ."
        }
      ],
      applications: [
        "Truy vấn động tổng, `min`, `max`, `gcd`, tổng đoạn con lớn nhất trên đoạn `[l..r]`.",
        "Cập nhật cộng/gán trên cả đoạn `[l..r]` kết hợp truy vấn đoạn nhờ Lazy Propagation.",
        "Tìm vị trí đầu tiên trên cây thỏa điều kiện (Walk on Segment Tree trong `O(log N)`)."
      ],
      visual: {
        mode: "steps",
        caption: "Truy vấn tổng đoạn [2..4] trên cây phân đoạn của mảng a = [2, 5, 1, 4]",
        steps: [
          {
            title: "Bước 1: Cây phân đoạn tổng của a = [2, 5, 1, 4]",
            note: "Mỗi nút cha bằng tổng 2 nút con trực tiếp: `[1..2] = 2+5 = 7`, `[3..4] = 1+4 = 5`, gốc `[1..4] = 7+5 = 12`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "n1", x: 280, y: 40, label: "12", sub: "[1..4]" },
                  { id: "n2", x: 160, y: 110, label: "7", sub: "[1..2]" },
                  { id: "n3", x: 400, y: 110, label: "5", sub: "[3..4]" },
                  { id: "n4", x: 100, y: 180, label: "2", sub: "[1..1]" },
                  { id: "n5", x: 220, y: 180, label: "5", sub: "[2..2]" },
                  { id: "n6", x: 340, y: 180, label: "1", sub: "[3..3]" },
                  { id: "n7", x: 460, y: 180, label: "4", sub: "[4..4]" }
                ],
                edges: [
                  { from: "n1", to: "n2" },
                  { from: "n1", to: "n3" },
                  { from: "n2", to: "n4" },
                  { from: "n2", to: "n5" },
                  { from: "n3", to: "n6" },
                  { from: "n3", to: "n7" }
                ]
              }
            ]
          },
          {
            title: "Bước 2: Bắt đầu truy vấn đoạn [2..4] tại gốc [1..4]",
            note: "`[1..4]` chỉ giao một phần với `[2..4]` (không nằm trọn bên trong) → tách đôi và rẽ xuống 2 con `[1..2]` và `[3..4]`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "n1", x: 280, y: 40, label: "12", sub: "[1..4]", state: "active" },
                  { id: "n2", x: 160, y: 110, label: "7", sub: "[1..2]", state: "active" },
                  { id: "n3", x: 400, y: 110, label: "5", sub: "[3..4]", state: "active" },
                  { id: "n4", x: 100, y: 180, label: "2", sub: "[1..1]" },
                  { id: "n5", x: 220, y: 180, label: "5", sub: "[2..2]" },
                  { id: "n6", x: 340, y: 180, label: "1", sub: "[3..3]" },
                  { id: "n7", x: 460, y: 180, label: "4", sub: "[4..4]" }
                ],
                edges: [
                  { from: "n1", to: "n2", state: "active" },
                  { from: "n1", to: "n3", state: "active" },
                  { from: "n2", to: "n4" },
                  { from: "n2", to: "n5" },
                  { from: "n3", to: "n6" },
                  { from: "n3", to: "n7" }
                ]
              },
              {
                type: "arrow",
                text: "Gốc [1..4] giao một phần với [2..4] -> gọi đệ quy xuống [1..2] và [3..4]"
              }
            ]
          },
          {
            title: "Bước 3: Dừng sớm ở nhánh phải, đi tiếp nhánh trái",
            note: "`[3..4]` nằm trọn trong `[2..4]` → lấy ngay `5` mà không cần xuống lá `[3..3], [4..4]`. Nhánh `[1..2]` rẽ xuống `[1..1]` (ngoài đoạn, bỏ qua) và `[2..2]` (nằm trọn, lấy `5`).",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "n1", x: 280, y: 40, label: "12", sub: "[1..4]" },
                  { id: "n2", x: 160, y: 110, label: "7", sub: "[1..2]", state: "active" },
                  { id: "n3", x: 400, y: 110, label: "5", sub: "lấy 5", state: "done" },
                  { id: "n4", x: 100, y: 180, label: "2", sub: "bỏ", state: "muted" },
                  { id: "n5", x: 220, y: 180, label: "5", sub: "lấy 5", state: "done" },
                  { id: "n6", x: 340, y: 180, label: "1", sub: "[3..3]", state: "muted" },
                  { id: "n7", x: 460, y: 180, label: "4", sub: "[4..4]", state: "muted" }
                ],
                edges: [
                  { from: "n1", to: "n2", state: "active" },
                  { from: "n1", to: "n3", state: "active" },
                  { from: "n2", to: "n4", state: "dashed" },
                  { from: "n2", to: "n5", state: "active" },
                  { from: "n3", to: "n6", state: "dashed" },
                  { from: "n3", to: "n7", state: "dashed" }
                ]
              }
            ]
          },
          {
            title: "Bước 4: Tổng hợp kết quả trả về",
            note: "Gộp giá trị từ đúng các nút đại diện cho đoạn `[2..4]`: `st[[2..2]] + st[[3..4]] = 5 + 5 = 10`.",
            blocks: [
              {
                type: "tree",
                width: 560,
                height: 220,
                nodes: [
                  { id: "n1", x: 280, y: 40, label: "10", sub: "kết quả", state: "active" },
                  { id: "n2", x: 160, y: 110, label: "5", sub: "0 + 5" },
                  { id: "n3", x: 400, y: 110, label: "5", sub: "[3..4]", state: "done" },
                  { id: "n4", x: 100, y: 180, label: "2", sub: "[1..1]", state: "muted" },
                  { id: "n5", x: 220, y: 180, label: "5", sub: "[2..2]", state: "done" },
                  { id: "n6", x: 340, y: 180, label: "1", sub: "[3..3]", state: "muted" },
                  { id: "n7", x: 460, y: 180, label: "4", sub: "[4..4]", state: "muted" }
                ],
                edges: [
                  { from: "n1", to: "n2", state: "active" },
                  { from: "n1", to: "n3", state: "active" },
                  { from: "n2", to: "n4", state: "dashed" },
                  { from: "n2", to: "n5", state: "active" },
                  { from: "n3", to: "n6", state: "dashed" },
                  { from: "n3", to: "n7", state: "dashed" }
                ]
              },
              {
                type: "arrow",
                text: "truy_van(1, 1, 4, 2, 4) = 5 + 5 = 10"
              }
            ]
          }
        ]
      },
      code: {
        snippet: `const int MAXN = 200005;
long long st[4 * MAXN];

// Gán a[pos] = val và cập nhật ngược lên gốc
void cap_nhat(int id, int l, int r, int pos, long long val) {
    if (l == r) {
        st[id] = val;
        return;
    }
    int mid = (l + r) / 2;
    if (pos <= mid) cap_nhat(id * 2, l, mid, pos, val);
    else cap_nhat(id * 2 + 1, mid + 1, r, pos, val);
    st[id] = st[id * 2] + st[id * 2 + 1];
}

// Truy vấn tổng trên đoạn [u..v]
long long truy_van(int id, int l, int r, int u, int v) {
    if (v < l || r < u) return 0;             // Không giao
    if (u <= l && r <= v) return st[id];      // Nằm trọn
    int mid = (l + r) / 2;
    return truy_van(id * 2, l, mid, u, v)
         + truy_van(id * 2 + 1, mid + 1, r, u, v);
}`
      }
    },

    // =========================================================================
    // 11. BẢNG THƯA (SPARSE TABLE) — VISUAL MODE: STEPS
    // =========================================================================
    {
      id: "sparse-table",
      group: "advanced",
      title: "Bảng thưa",
      titleEn: "Sparse Table",
      complexity: "Dựng O(N log N) | Truy vấn RMQ O(1)",
      bounds: "N <= 5*10^5, Q <= 10^6 (mảng tĩnh)",
      essence: [
        "Tiền xử lý bảng `st[k][i]` lưu kết quả của đoạn có độ dài **`2^k`** bắt đầu tại chỉ số `i`, tức `[i .. i + 2^k - 1]`.",
        "Hàng `k` được dựng từ hai đoạn độ dài `2^(k-1)` kề nhau ở hàng `k - 1`: `st[k][i] = op(st[k - 1][i], st[k - 1][i + (1 << (k - 1))])` trong tổng `O(N log N)`.",
        "Với mọi phép toán **lũy đẳng** (`op(x, x) = x` như `min`, `max`, `gcd`, bitwise `&`, `|`), đoạn `[l..r]` bất kỳ được phủ bởi **đúng 2 đoạn độ dài `2^k`** (`k = floor(log2(r - l + 1))`) có thể chồng lấn lên nhau → trả lời trong **`O(1)`**."
      ],
      conditions: [
        "Mảng dữ liệu phải **tĩnh** (không có thao tác cập nhật sau khi dựng bảng).",
        "Để đạt truy vấn `O(1)`, phép toán bắt buộc có tính lũy đẳng (`min`, `max`, `gcd`, `&`, `|`). Với phép toán không lũy đẳng (như tổng), vẫn truy vấn được bằng cách tách nhị phân trong `O(log N)`."
      ],
      techniques: [
        {
          label: "Tính trước bảng `lg[i]`",
          detail: "Khởi tạo `lg[1] = 0; lg[i] = lg[i / 2] + 1;` để tránh gọi `std::log2` (chậm và dễ sai số số thực)."
        },
        {
          label: "Đặt chiều `[LOG][MAXN]`",
          detail: "Đặt chỉ số `k` ở chiều ngoài `st[k][i]` giúp truy cập liên tiếp trong bộ nhớ đệm khi dựng bảng, nhanh hơn rõ rệt so với `st[MAXN][LOG]`."
        },
        {
          label: "Công thức phủ 2 đoạn chồng lấn",
          detail: "Với `k = lg[r - l + 1]`: lấy `op(st[k][l], st[k][r - (1 << k) + 1])`."
        }
      ],
      pitfalls: [
        {
          wrong: "Dùng công thức phủ 2 đoạn chồng lấn cho phép **tổng**",
          right: "Chỉ dùng `O(1)` chồng lấn cho `min`, `max`, `gcd`, `&`, `|`",
          note: "Phần giao giữa 2 đoạn bị cộng lặp 2 lần nên sai kết quả với phép cộng."
        },
        {
          wrong: "Không kiểm tra điều kiện biên `i + (1 << k) - 1 <= n` khi dựng bảng",
          right: "`for (int i = 1; i + (1 << k) - 1 <= n; ++i)`",
          note: "Tránh truy cập `i + (1 << (k - 1))` vượt ngoài mảng `n`."
        }
      ],
      applications: [
        "Truy vấn RMQ (Range Minimum/Maximum Query) với số lượng truy vấn rất lớn (`Q >= 10^6`).",
        "Tìm tổ tiên chung gần nhất (LCA) trong `O(1)` kết hợp Euler Tour.",
        "Truy vấn `gcd` đoạn kết hợp tìm kiếm nhị phân theo biên phải."
      ],
      visual: {
        mode: "steps",
        caption: "Dựng Sparse Table tìm min trên a[1..6] = [7, 2, 5, 3, 6, 1] và truy vấn min(2..6) trong O(1)",
        steps: [
          {
            title: "Bước 1: Khởi tạo hàng k = 0 (độ dài 2^0 = 1)",
            note: "Mỗi ô `st[0][i]` quản lý đoạn 1 phần tử `[i..i]`, gán trực tiếp bằng `a[i]`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng st[k][i] — hàng k = 0",
                cols: ["i=1", "i=2", "i=3", "i=4", "i=5", "i=6"],
                rows: [
                  { label: "k=0 (dài 1)", cells: ["7", "2", "5", "3", "6", "1"] },
                  { label: "k=1 (dài 2)", cells: ["·", "·", "·", "·", "·", "—"] },
                  { label: "k=2 (dài 4)", cells: ["·", "·", "·", "—", "—", "—"] }
                ],
                active: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]
              }
            ]
          },
          {
            title: "Bước 2: Dựng hàng k = 1 (dài 2) và k = 2 (dài 4)",
            note: "Tính `st[k][i] = min(st[k-1][i], st[k-1][i + 2^(k-1)])`. Ví dụ `st[2][2] = min(st[1][2], st[1][4]) = min(2, 3) = 2`.",
            blocks: [
              {
                type: "grid",
                label: "Bảng st[k][i] sau khi tiền xử lý O(N log N)",
                cols: ["i=1", "i=2", "i=3", "i=4", "i=5", "i=6"],
                rows: [
                  { label: "k=0 (dài 1)", cells: ["7", "2", "5", "3", "6", "1"] },
                  { label: "k=1 (dài 2)", cells: ["2", "2", "3", "3", "1", "—"] },
                  { label: "k=2 (dài 4)", cells: ["2", "2", "1", "—", "—", "—"] }
                ],
                done: [[1, 1], [1, 3]],
                active: [[2, 1]]
              },
              {
                type: "arrow",
                text: "st[2][2] = min(st[1][2], st[1][4]) = min(2, 3) = 2  (quản lý đoạn [2..5])"
              }
            ]
          },
          {
            title: "Bước 3: Truy vấn O(1) min(2..6) bằng 2 đoạn chồng lấn",
            note: "Độ dài `len = 6 - 2 + 1 = 5` → `k = floor(log2(5)) = 2` (`2^k = 4`). Lấy `min(st[2][2], st[2][3])` phủ `[2..5]` và `[3..6]` (chồng trên `[3..5]`), cho kết quả `min(2, 1) = 1`.",
            blocks: [
              {
                type: "grid",
                label: "Đọc trực tiếp 2 ô ở hàng k = 2",
                cols: ["i=1", "i=2", "i=3", "i=4", "i=5", "i=6"],
                rows: [
                  { label: "k=0 (dài 1)", cells: ["7", "2", "5", "3", "6", "1"] },
                  { label: "k=1 (dài 2)", cells: ["2", "2", "3", "3", "1", "—"] },
                  { label: "k=2 (dài 4)", cells: ["2", "2", "1", "—", "—", "—"] }
                ],
                active: [[2, 1], [2, 2]]
              },
              {
                type: "arrow",
                text: "min(2..6) = min(st[2][2], st[2][6 - 4 + 1]) = min(st[2][2], st[2][3]) = min(2, 1) = 1"
              }
            ]
          }
        ]
      },
      code: {
        headers: "<algorithm>",
        snippet: `const int MAXN = 200005;
const int LOG = 18;
int st[LOG][MAXN], lg[MAXN];

// Tiền xử lý bảng thưa tìm min trong O(N log N)
void xay_bang(const int a[], int n) {
    lg[1] = 0;
    for (int i = 2; i <= n; ++i) lg[i] = lg[i / 2] + 1;
    for (int i = 1; i <= n; ++i) st[0][i] = a[i];

    for (int k = 1; (1 << k) <= n; ++k) {
        for (int i = 1; i + (1 << k) - 1 <= n; ++i) {
            st[k][i] = std::min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
        }
    }
}

// Truy vấn giá trị nhỏ nhất đoạn [l..r] trong O(1)
int truy_van_min(int l, int r) {
    int k = lg[r - l + 1];
    return std::min(st[k][l], st[k][r - (1 << k) + 1]);
}`
      }
    }
  ]
};
