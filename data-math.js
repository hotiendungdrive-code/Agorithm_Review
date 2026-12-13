// Dữ liệu Phần 4: Nền tảng toán
// Nạp trực tiếp qua <script src="data-math.js"> (tương thích file://)

window.DATA_MATH = {
  overview: {
    title: "Đối chiếu phép chuyển Toán giúp hạ độ phức tạp",
    columns: ["Bài toán", "Duyệt trực tiếp", "Công thức / Biến đổi toán", "Độ phức tạp mới"],
    rows: [
      ["Tổng `1..n` và `1^2..n^2`", "`O(N)`", "`n(n+1)/2` và `n(n+1)(2n+1)/6`", "`O(1)`"],
      ["Đếm bội của `k` trong `[L..R]`", "`O(R - L)`", "`floor(R/k) - floor((L-1)/k)`", "`O(1)`"],
      ["Tổng thương `∑ floor(n/i)` (`i = 1..n`)", "`O(N)`", "Nhảy khối thương với `r = n / (n / l)`", "`O(sqrt(N))`"],
      ["Số mũ nguyên tố `p` trong `n!`", "`O(N)`", "Legendre: `∑ floor(n / p^k)` (`k >= 1`)", "`O(log_p N)`"],
      ["Đếm số chia hết ít nhất 1 số trong `k` số", "`O(N * k)`", "Bù trừ `2^k` tập con bằng `lcm`", "`O(2^k)`"],
      ["Tổng `∑_{i < j} |a[i] - a[j]|`", "`O(N^2)`", "Sắp tăng dần rồi tính `∑ a[i] * (2i - n + 1)`", "`O(N log N)`"],
      ["Tìm `x` cực tiểu hóa `∑ |x - a[i]|`", "`O(N^2)`", "Đạt cực tiểu tại trung vị `a[n/2]` sau khi sắp", "`O(N log N)`"],
      ["Diện tích đa giác `N` đỉnh nguyên", "Sai số `double`", "Shoelace: `2S = |∑ (x_i*y_{i+1} - x_{i+1}*y_i)|`", "`O(N)` nguyên 100%"]
    ]
  },

  groups: [
    { id: "series", label: "Dãy số & Số học" },
    { id: "counting", label: "Tổ hợp & Nguyên lý đếm" },
    { id: "algebra-geo", label: "Đại số, Hình học & Bất biến" }
  ],

  items: [
    // =========================================================================
    // 1. TỔNG CẤP SỐ & TỔNG LŨY THỪA
    // =========================================================================
    {
      id: "tong-day-so",
      group: "series",
      title: "Tổng cấp số & Tổng lũy thừa",
      titleEn: "Series & Power Sums",
      complexity: "O(1) hoặc O(log N)",
      bounds: "N <= 10^9 (nguyên) | N <= 10^18 (mod P)",
      idea: [
        "Thay vòng lặp cộng dồn `O(N)` bằng công thức đóng `O(1)` cho cấp số cộng, cấp số nhân và tổng lũy thừa.",
        "Tổng lũy thừa rút gọn thành đa thức theo `n`, tính tức thì ngay cả với `N <= 10^18`."
      ],
      conditions: [
        "Dãy tuân theo quy luật cố định: cách đều (cấp số cộng), tỉ số không đổi (cấp số nhân) hoặc lũy thừa bậc thấp.",
        "Khi kết quả lấy dư theo `mod P`, mẫu số phải có nghịch đảo modulo (`gcd(mẫu, P) = 1`)."
      ],
      table: {
        headers: ["Dãy số", "Công thức đóng", "Độ phức tạp"],
        rows: [
          ["Tổng `1 + 2 + ... + n`", "`n * (n + 1) / 2`", "`O(1)`"],
          ["Tổng bình phương `1^2 + ... + n^2`", "`n * (n + 1) * (2n + 1) / 6`", "`O(1)`"],
          ["Tổng lập phương `1^3 + ... + n^3`", "`[n * (n + 1) / 2]^2`", "`O(1)`"],
          ["Tổng `n` số lẻ đầu `1 + 3 + ... + (2n - 1)`", "`n^2`", "`O(1)`"],
          ["Cấp số cộng (`k` số, đầu `u1`, cuối `uk`)", "`k * (u1 + uk) / 2`", "`O(1)`"],
          ["Cấp số nhân `1 + r + ... + r^n` (`r != 1`)", "`(r^(n + 1) - 1) / (r - 1)`", "`O(log N)`"]
        ]
      },
      techniques: [
        {
          label: "Chia thừa số trước khi nhân",
          detail: "Trong tích `n(n+1)(2n+1)/6`, chia thừa số chẵn cho `2` và thừa số chia hết cho `3` trước khi nhân để tránh tràn `long long`."
        },
        {
          label: "Chia theo modulo P nguyên tố",
          detail: "Với `P = 10^9 + 7`, thay phép `/ 2` và `/ 6` bằng nhân nghịch đảo `inv(2) = 500000004` và `inv(6) = 166666668`."
        },
        {
          label: "Tổng đoạn `[L..R]` qua hiệu tiền tố",
          detail: "Mọi tổng trên đoạn `[L..R]` đều quy về `S(R) - S(L - 1)` để tránh sai lệch chỉ số biên."
        }
      ],
      applications: [
        "Tính tổng bội số của `k` không vượt quá `n`: đặt `m = n / k`, tổng bằng `k * m * (m + 1) / 2`.",
        "Đếm số cặp, số hình chữ nhật trên lưới hoặc tổng trọng số các đoạn con liên tiếp.",
        "Tính tổng cấp số nhân theo modulo trong bài toán đếm chuỗi, hàm sinh và quy hoạch động."
      ],
      pitfalls: [
        {
          wrong: "`long long s = n * (n + 1) * (2 * n + 1) / 6;`",
          right: "Rút gọn thừa số chia hết cho `2` và `3` trước khi nhân",
          note: "Nhân đủ 3 thừa số dễ tràn `long long` dù kết quả cuối vừa."
        },
        {
          wrong: "`(a % MOD) / 6` khi tính tổng bình phương theo modulo",
          right: "`(a % MOD) * inv6 % MOD`",
          note: "Phép chia không bảo toàn đồng dư; phải nhân nghịch đảo modulo."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Rút gọn thừa số 2 và 3 khi tính `1^2 + 2^2 + 3^2 + 4^2` (`n = 4`)",
        blocks: [
          {
            type: "array",
            label: "3 thừa số ban đầu của `n(n + 1)(2n + 1)` với `n = 4`",
            cells: ["a = 4", "b = 5", "c = 9"],
            indices: ["n", "n + 1", "2n + 1"],
            active: [0, 2],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Chia thừa số chẵn `a = 4` cho `2` (`a -> 2`), chia thừa số bội `3` là `c = 9` cho `3` (`c -> 3`)"
          },
          {
            type: "array",
            label: "3 thừa số sau rút gọn trước khi nhân",
            cells: ["a = 2", "b = 5", "c = 3"],
            indices: ["4 / 2", "giữ nguyên", "9 / 3"],
            done: [0, 1, 2],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Nhân trực tiếp: `2 * 5 * 3 = 30` (khớp `1 + 4 + 9 + 16 = 30`, không cần chia lại)"
          }
        ]
      },
      code: {
        headers: "Không cần header bổ sung",
        snippet: `// Tính 1 + 2 + ... + n, chia 2 trước khi nhân để giảm nguy cơ tràn số
long long tong_1_n(long long n) {
    return (n % 2 == 0) ? (n / 2) * (n + 1) : n * ((n + 1) / 2);
}

// Tính 1^2 + ... + n^2, rút gọn thừa số 2 và 3 trước khi nhân
long long tong_binh_phuong(long long n) {
    long long a = n, b = n + 1, c = 2 * n + 1;
    if (a % 2 == 0) a /= 2;
    else b /= 2;
    if (a % 3 == 0) a /= 3;
    else if (b % 3 == 0) b /= 3;
    else c /= 3;
    return a * b * c;
}`
      }
    },

    // =========================================================================
    // 2. ĐẾM BỘI, CHIA NGUYÊN & ƯỚC SỐ
    // =========================================================================
    {
      id: "chia-het-uoc-so",
      group: "series",
      title: "Đếm bội, Chia nguyên & Ước số",
      titleEn: "Divisibility & Divisors",
      complexity: "O(1) hoặc O(sqrt(N))",
      bounds: "L, R <= 10^18 | N <= 10^12 (nhảy khối)",
      idea: [
        "Số bội của `k` trong `[1..X]` bằng `floor(X / k)`, giúp đếm bội trên `[L..R]` trong `O(1)`.",
        "Ước của `n` đi theo cặp `(d, n/d)` quanh `sqrt(n)`; thương `floor(n/i)` chỉ nhận tối đa `2*sqrt(n)` giá trị."
      ],
      conditions: [
        "Áp dụng `R / k - (L - 1) / k` với `L >= 1, k > 0`; nếu `L <= 0` cần tách phần âm và số `0`.",
        "Nhảy khối thương dùng cho tổng dạng `∑ f(i) * floor(n / i)` khi biết tổng `f(i)` trên từng đoạn `[l..r]`."
      ],
      table: {
        headers: ["Phép toán", "Công thức", "Độ phức tạp"],
        rows: [
          ["Đếm bội của `k` trong `[L..R]` (`L >= 1`)", "`R / k - (L - 1) / k`", "`O(1)`"],
          ["Chia nguyên làm tròn lên `ceil(a / b)`", "`(a + b - 1) / b` (`a >= 0, b > 0`)", "`O(1)`"],
          ["Duyệt cặp ước đối xứng của `n`", "`d` từ `1..sqrt(n)`; bỏ trùng khi `d * d == n`", "`O(sqrt(N))`"],
          ["Tổng thương `∑_{i=1..n} floor(n / i)`", "Khối `[l..r]` cùng `q = n / l`, `r = n / q`", "`O(sqrt(N))`"]
        ]
      },
      techniques: [
        {
          label: "Số chính phương và tính chẵn lẻ số ước",
          detail: "Vì mọi ước ghép cặp `(d, n / d)` chỉ trùng khi `d = sqrt(n)`, số nguyên dương có số ước lẻ khi và chỉ khi nó là số chính phương."
        },
        {
          label: "Nhảy khối thương (Floor Division Grouping)",
          detail: "Tại vị trí `l`, mọi `i` trong `[l..r]` với `r = n / (n / l)` đều có cùng thương `q = n / l`, nên gộp thành `q * (r - l + 1)` rồi nhảy `l = r + 1`."
        },
        {
          label: "Làm tròn lên không dùng double",
          detail: "Viết `(a + b - 1) / b` thay cho `std::ceil((double)a / b)` để đảm bảo chính xác tuyệt đối với `long long` tới `10^18`."
        }
      ],
      applications: [
        "Đếm số ước chung, tổng số ước của mọi số trong `1..n` (`∑_{i=1..n} d(i) = ∑_{i=1..n} floor(n / i)`).",
        "Tính số bước tối thiểu chia đều hoặc xếp nhóm kích thước cố định bằng công thức làm tròn lên.",
        "Đếm số chính phương trong `[L..R]`: `floor(sqrt(R)) - floor(sqrt(L - 1))`."
      ],
      pitfalls: [
        {
          wrong: "`R / k - L / k` để đếm bội trong `[L..R]`",
          right: "`R / k - (L - 1) / k`",
          note: "Trừ `L / k` sẽ bỏ sót chính `L` khi `L` chia hết cho `k`."
        },
        {
          wrong: "`(a + b - 1) / b` khi `a + b` gần `9 * 10^18`",
          right: "`(a == 0) ? 0 : (a - 1) / b + 1`",
          note: "Cộng `a + b` có thể tràn `long long`; trừ `1` trước an toàn hơn."
        }
      ],
      visual: {
        mode: "steps",
        caption: "Nhảy khối thương tính `∑ floor(10 / i)` với `i = 1..10` trong 3 bước",
        steps: [
          {
            title: "Bước 1: Các khối đơn đầu tiên (`i = 1, 2, 3`)",
            note: "Với `l = 1, 2, 3`, thương `q = 10/l` lần lượt là `10, 5, 3` (`r = l`), cộng nhanh được `10 + 5 + 3 = 18`.",
            blocks: [
              {
                type: "array",
                label: "Giá trị `floor(10 / i)` với `i = 1..10`",
                cells: ["10", "5", "3", "2", "2", "1", "1", "1", "1", "1"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
                active: [0, 1, 2],
                style: "cells"
              },
              {
                type: "arrow",
                text: "3 khối `[1..1]`, `[2..2]`, `[3..3]` ⇒ `tong = 10*1 + 5*1 + 3*1 = 18`, tiếp theo `l = 4`"
              }
            ]
          },
          {
            title: "Bước 2: Nhảy khối `l = 4` (`q = 2`, `r = 5`)",
            note: "Tính `q = 10 / 4 = 2`, `r = 10 / 2 = 5`; gộp cả đoạn `[4..5]` có `2` phần tử cùng thương `2`.",
            blocks: [
              {
                type: "array",
                label: "Khối cùng thương `q = 2` trên đoạn `[4..5]`",
                cells: ["10", "5", "3", "2", "2", "1", "1", "1", "1", "1"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
                done: [0, 1, 2],
                active: [3, 4],
                pointers: [{ idx: 3, text: "l=4" }, { idx: 4, text: "r=5" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "`tong += 2 * (5 - 4 + 1) = 4` ⇒ `tong = 22`, nhảy sang `l = r + 1 = 6`"
              }
            ]
          },
          {
            title: "Bước 3: Nhảy khối cuối `l = 6` (`q = 1`, `r = 10`)",
            note: "Tính `q = 10 / 6 = 1`, `r = 10 / 1 = 10`; gộp cả 5 phần tử `[6..10]` trong một phép nhân.",
            blocks: [
              {
                type: "array",
                label: "Khối cùng thương `q = 1` trên đoạn `[6..10]`",
                cells: ["10", "5", "3", "2", "2", "1", "1", "1", "1", "1"],
                indices: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
                done: [0, 1, 2, 3, 4],
                active: [5, 6, 7, 8, 9],
                pointers: [{ idx: 5, text: "l=6" }, { idx: 9, text: "r=10" }],
                style: "cells"
              },
              {
                type: "arrow",
                text: "`tong += 1 * (10 - 6 + 1) = 5` ⇒ Kết quả `27` (chỉ 5 vòng nhảy thay vì 10 bước)"
              }
            ]
          }
        ]
      },
      code: {
        headers: "Không cần header bổ sung",
        snippet: `// Đếm số bội của k trong đoạn [l..r] (l >= 1, k > 0)
long long dem_boi(long long l, long long r, long long k) {
    if (l > r) return 0;
    return r / k - (l - 1) / k;
}

// Tính tổng floor(n / i) với i = 1..n trong O(sqrt(n))
long long tong_thuong_nhanh(long long n) {
    long long tong = 0;
    for (long long l = 1; l <= n; ) {
        long long q = n / l;        // Thương chung của cả khối
        long long r = n / q;        // Chỉ số cuối cùng có thương q
        tong += q * (r - l + 1);
        l = r + 1;
    }
    return tong;
}`
      }
    },

    // =========================================================================
    // 3. ĐỒNG DƯ, SỐ MŨ GIAI THỪA & THỪA SỐ
    // =========================================================================
    {
      id: "dong-du-giai-thua",
      group: "series",
      title: "Đồng dư, Số mũ giai thừa & Thừa số",
      titleEn: "Modulo & Legendre",
      complexity: "O(log N) hoặc O(sqrt(N))",
      bounds: "N <= 10^18 (Legendre) | N <= 10^12 (phân tích)",
      idea: [
        "Công thức Legendre tính số mũ nguyên tố `p` trong `n!` bằng `∑ floor(n/p^k)` mà không tính `n!`.",
        "Từ phân tích `n = ∏ p_i^e_i`, suy ra ngay số ước `∏(e_i + 1)` và tổng ước trong `O(sqrt(N))`."
      ],
      conditions: [
        "Công thức Legendre chỉ đúng khi `p` là **số nguyên tố**; nếu `k` là hợp số phải phân tích `k` ra thừa số nguyên tố.",
        "Chu kỳ chữ số tận cùng của `a^b` (`b >= 1`) có chu kỳ ước của `4` nên rút gọn số mũ theo `mod 4`."
      ],
      table: {
        headers: ["Đại lượng", "Công thức", "Độ phức tạp"],
        rows: [
          ["Số mũ nguyên tố `p` trong `n!`", "`v_p(n!) = ∑_{k>=1} floor(n / p^k)`", "`O(log_p N)`"],
          ["Số chữ số `0` tận cùng của `n!`", "`v_5(n!) = floor(n/5) + floor(n/25) + ...`", "`O(log_5 N)`"],
          ["Số ước từ `n = ∏ p_i^e_i`", "`d(n) = ∏ (e_i + 1)`", "`O(sqrt(N))`"],
          ["Tổng ước từ `n = ∏ p_i^e_i`", "`sigma(n) = ∏ ((p_i^(e_i + 1) - 1) / (p_i - 1))`", "`O(sqrt(N))`"],
          ["Đồng dư phép trừ không âm", "`((a - b) % m + m) % m`", "`O(1)`"],
          ["Chữ số tận cùng của `a^b` (`b >= 1`)", "Rút gọn mũ `e = (b % 4 == 0) ? 4 : b % 4`", "`O(1)`"]
        ]
      },
      techniques: [
        {
          label: "Chia dần `n /= p` trong Legendre",
          detail: "Thay vì duy trì biến lũy thừa `pk *= p` dễ tràn `long long`, chia liên tiếp `n /= p` rồi cộng dồn vào đáp án."
        },
        {
          label: "Số mũ hợp số `k` trong `n!`",
          detail: "Phân tích `k = ∏ p_i^c_i`, số mũ lớn nhất của `k` chia hết `n!` bằng `min_i floor(v_{p_i}(n!) / c_i)`."
        },
        {
          label: "Đồng dư số âm và số lớn",
          detail: "Luôn chuẩn hóa kết quả phép trừ về `[0..m - 1]` bằng `((a - b) % m + m) % m` ngay sau mỗi bước."
        }
      ],
      applications: [
        "Đếm số chữ số `0` cuối của `n!` trong hệ thập phân (`v_5(n!)`) hoặc trong hệ cơ số `B` bất kỳ.",
        "Kiểm tra `k^m` có chia hết `C(n, r)` hay `n!` không mà không bị tràn số.",
        "Tìm chữ số tận cùng của lũy thừa khổng lồ `a^b` khi `b` có tới `10^5` chữ số."
      ],
      pitfalls: [
        {
          wrong: "`for (long long pk = p; pk <= n; pk *= p)`",
          right: "`for (; n >= p; n /= p) ans += n / p;`",
          note: "Nhân `pk *= p` bị tràn `long long` khi `n` gần `10^18`."
        },
        {
          wrong: "`a^(b % 4) % 10` khi `b` chia hết cho `4` (`b > 0`)",
          right: "Đặt `e = (b % 4 == 0) ? 4 : b % 4`",
          note: "`2^4 = 16` tận cùng là `6`, khác hoàn toàn `2^0 = 1`."
        }
      ],
      code: {
        headers: "Không cần header bổ sung",
        snippet: `// Số mũ của số nguyên tố p trong n! (Legendre, tránh tràn p^k)
long long so_mu_legendre(long long n, long long p) {
    long long ans = 0;
    for (; n >= p; n /= p) ans += n / p;
    return ans;
}

// Đếm số ước của n qua phân tích thừa số nguyên tố
long long dem_uoc_phan_tich(long long n) {
    long long ans = 1;
    for (long long d = 2; d * d <= n; ++d) {
        int e = 0;
        while (n % d == 0) { n /= d; ++e; }
        if (e > 0) ans *= (e + 1);
    }
    if (n > 1) ans *= 2;
    return ans;
}`
      }
    },

    // =========================================================================
    // 4. TỔ HỢP & CHIA KẸO EULER
    // =========================================================================
    {
      id: "to-hop-chia-keo",
      group: "counting",
      title: "Tổ hợp & Chia kẹo Euler",
      titleEn: "Combinatorics & Stars-and-Bars",
      complexity: "O(K) hoặc O(1) sau tiền xử lý",
      bounds: "N <= 60 (nguyên) | N <= 10^6 (mod P)",
      idea: [
        "Quy bài toán đếm về chọn tập con không thứ tự `C(n, k)` hoặc sắp xếp có thứ tự `A(n, k)`.",
        "Chia kẹo Euler biến đếm nghiệm nguyên phương trình tổng thành bài toán chọn vị trí đặt vách ngăn."
      ],
      conditions: [
        "Các đối tượng phân biệt khi dùng hoán vị/chỉnh hợp/tổ hợp; các viên kẹo giống nhau khi dùng chia kẹo Euler.",
        "Khi có cận dưới `x_i >= c_i`, đổi biến `y_i = x_i - c_i >= 0` và giảm tổng đi `∑ c_i`."
      ],
      table: {
        headers: ["Mô hình đếm", "Công thức", "Điều kiện"],
        rows: [
          ["Hoán vị `n` phần tử khác nhau", "`P(n) = n!`", "`n >= 0`"],
          ["Chỉnh hợp chập `k` của `n`", "`A(n, k) = n! / (n - k)!`", "`0 <= k <= n`"],
          ["Tổ hợp chập `k` của `n`", "`C(n, k) = n! / (k! * (n - k)!)`", "`0 <= k <= n`"],
          ["Số cặp không phân biệt thứ tự", "`C(n, 2) = n * (n - 1) / 2`", "`n >= 2`"],
          ["Chia `n` kẹo cho `k` người (`x_i >= 1`)", "`C(n - 1, k - 1)`", "`1 <= k <= n`"],
          ["Chia `n` kẹo cho `k` người (`x_i >= 0`)", "`C(n + k - 1, k - 1)`", "`n >= 0, k >= 1`"]
        ]
      },
      techniques: [
        {
          label: "Tam giác Pascal (`O(N^2)`)",
          detail: "Dùng hệ thức `C(n, k) = C(n-1, k-1) + C(n-1, k)` không cần phép chia, chạy đúng với mọi modulo kể cả hợp số."
        },
        {
          label: "Tiền xử lý `fact[]` & `inv_fact[]` (`O(1)`/truy vấn)",
          detail: "Với `mod P` nguyên tố và `N <= 10^6`, tiền xử lý giai thừa và nghịch đảo giai thừa trong `O(N)` để tính `C(n, k)` trong `O(1)`."
        },
        {
          label: "Nhân-chia xen kẽ cho `n` nhỏ",
          detail: "Lấy `k = min(k, n - k)` rồi lặp `res = res * (n - k + i) / i` để mỗi bước đều chia hết và giữ giá trị nhỏ nhất."
        }
      ],
      applications: [
        "Đếm số đường đi ngắn nhất trên lưới `(0, 0) -> (n, m)` chỉ đi sang phải và lên trên: `C(n + m, n)`.",
        "Đếm số dãy không giảm độ dài `k` lấy giá trị trong `[1..m]`: `C(m + k - 1, k)`.",
        "Đếm nghiệm nguyên của phương trình `x_1 + x_2 + ... + x_k <= n` bằng cách thêm biến bù `x_{k+1} >= 0`."
      ],
      pitfalls: [
        {
          wrong: "`res *= (n - k + i) / i;`",
          right: "`res = res * (n - k + i) / i;`",
          note: "Viết `*=` làm `(n - k + i) / i` bị chia nguyên trước."
        },
        {
          wrong: "Tính `n! / (k! * (n - k)!)` trực tiếp bằng `long long`",
          right: "Dùng nhân-chia xen kẽ hoặc `fact[]` / `inv_fact[]` theo `mod P`",
          note: "`21!` đã vượt giới hạn `long long`, tràn ngay cả khi `C(n, k)` nhỏ."
        }
      ],
      code: {
        headers: "<algorithm>",
        snippet: `// Tính C(n, k) an toàn cho n <= 60 bằng nhân-chia xen kẽ
long long to_hop(int n, int k) {
    if (k < 0 || k > n) return 0;
    k = std::min(k, n - k);
    long long res = 1;
    for (int i = 1; i <= k; ++i) {
        res = res * (n - k + i) / i; // Tích i số liên tiếp luôn chia hết cho i
    }
    return res;
}

// Đếm nghiệm nguyên không âm x1 + ... + xk = n (chia kẹo Euler)
long long chia_keo_khong_am(int n, int k) {
    if (k <= 0) return 0;
    return to_hop(n + k - 1, k - 1);
}`
      }
    },

    // =========================================================================
    // 5. NGUYÊN LÝ BÙ TRỪ & DIRICHLET
    // =========================================================================
    {
      id: "bu-tru-dirichlet",
      group: "counting",
      title: "Nguyên lý Bù trừ & Dirichlet",
      titleEn: "Inclusion-Exclusion & Pigeonhole",
      complexity: "O(2^K) (bù trừ) | O(N) (Dirichlet)",
      bounds: "K <= 20 tập | N <= 10^18",
      idea: [
        "Nguyên lý bù trừ tính kích thước hợp nhiều tập bằng cách cộng giao lẻ tập và trừ giao chẵn tập.",
        "Nguyên lý Dirichlet khẳng định xếp `n` vật vào `k` hộp luôn có hộp chứa ít nhất `ceil(n/k)` vật."
      ],
      conditions: [
        "Bù trừ hiệu quả khi tính giao của tập con dễ (như bội chung nhỏ nhất `lcm`) và số điều kiện `K <= 20`.",
        "Dirichlet dùng để chứng minh tồn tại nghiệm, chặn trên độ dài tìm kiếm hoặc tìm đoạn con có tổng chia hết."
      ],
      table: {
        headers: ["Nguyên lý", "Công thức", "Ghi chú"],
        rows: [
          ["Bù trừ 2 tập", "`|A ∪ B| = |A| + |B| - |A ∩ B|`", "Trừ phần bị đếm lặp 2 lần"],
          ["Bù trừ 3 tập", "`∑|A| - ∑|A ∩ B| + |A ∩ B ∩ C|`", "Đổi dấu theo số tập giao"],
          ["Bù trừ tổng quát `k` tập", "`∑_{S != ∅} (-1)^(|S|-1) * |⋂_{i ∈ S} A_i|`", "Duyệt `mask = 1..(1 << k) - 1`"],
          ["Nguyên lý Dirichlet", "`n` vật, `k` hộp ⇒ có hộp `>= ceil(n / k)` vật", "`n > k` ⇒ có hộp `>= 2` vật"]
        ]
      },
      techniques: [
        {
          label: "Chặn tràn `lcm` sớm khi bù trừ",
          detail: "Trước khi tính `bcnn = (bcnn / g) * x`, kiểm tra `bcnn / g > n / x` để dừng sớm và tránh tràn `long long`."
        },
        {
          label: "Đếm phần bù (không thỏa mãn)",
          detail: "Khi cần đếm số nguyên trong `1..n` không chia hết cho số nào trong tập, lấy `n` trừ kết quả bù trừ của hợp."
        },
        {
          label: "Dirichlet với tổng tiền tố `mod n`",
          detail: "Xét `n + 1` tổng tiền tố `S[0..n] mod n` rơi vào `n` lớp dư, nên luôn tồn tại cặp `S[i] ≡ S[j] (mod n)` cho đoạn con chia hết `n`."
        }
      ],
      applications: [
        "Đếm số nguyên trong `[L..R]` chia hết cho ít nhất một số (hoặc nguyên tố cùng nhau với tất cả) trong tập `k` số.",
        "Tìm nhanh đoạn con không rỗng có tổng chia hết cho `n` trong `O(N)` nhờ định lý Dirichlet.",
        "Đếm nghiệm chia kẹo có ràng buộc cận trên `x_i <= u_i` bằng bù trừ trên các biến vi phạm."
      ],
      pitfalls: [
        {
          wrong: "`bcnn = bcnn * a[i] / ucln(bcnn, a[i]);`",
          right: "Kiểm tra `bcnn / g > n / a[i]` rồi mới tính `(bcnn / g) * a[i]`",
          note: "Nhân `bcnn * a[i]` trước dễ tràn `long long` khi `k` lớn."
        },
        {
          wrong: "Quên xét `S[0] = 0` khi tìm đoạn con chia hết cho `n`",
          right: "Khởi tạo `S[0] = 0` để có đủ `n + 1` tổng tiền tố",
          note: "Thiếu `S[0]` sẽ bỏ sót các đoạn bắt đầu từ vị trí `1`."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Bù trừ 2 tập: đếm số chia hết cho 2 hoặc 3 trong `1..12`",
        blocks: [
          {
            type: "array",
            label: "Tập A (bội của 2): `|A| = 12 / 2 = 6`",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
            active: [1, 3, 5, 7, 9, 11],
            muted: [0, 2, 4, 6, 8, 10],
            style: "cells"
          },
          {
            type: "array",
            label: "Tập B (bội của 3): `|B| = 12 / 3 = 4`",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
            active: [2, 5, 8, 11],
            muted: [0, 1, 3, 4, 6, 7, 9, 10],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Giao `A ∩ B` là bội `lcm(2, 3) = 6` (`{6, 12}`) bị đếm 2 lần ⇒ `|A ∩ B| = 12 / 6 = 2`"
          },
          {
            type: "array",
            label: "Hợp `A ∪ B`: `|A ∪ B| = 6 + 4 - 2 = 8` số",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
            done: [1, 2, 3, 5, 7, 8, 9, 11],
            muted: [0, 4, 6, 10],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<vector>",
        snippet: `long long ucln(long long a, long long b) { return b ? ucln(b, a % b) : a; }
// Đếm số trong [1..n] chia hết ít nhất 1 phần tử của a (k <= 20)
long long dem_boi_bu_tru(long long n, const std::vector<long long>& a) {
    int k = (int)a.size();
    long long ans = 0;
    for (int mask = 1; mask < (1 << k); ++mask) {
        long long bcnn = 1, dau = -1;
        for (int i = 0; i < k; ++i) if (mask & (1 << i)) {
            dau = -dau;
            long long g = ucln(bcnn, a[i]);
            if (bcnn / g > n / a[i]) { bcnn = n + 1; break; }
            bcnn = (bcnn / g) * a[i];
        }
        ans += dau * (n / bcnn);
    }
    return ans;
}`
      }
    },

    // =========================================================================
    // 6. BIẾN ĐỔI ĐẠI SỐ & TRUNG VỊ TỐI ƯU
    // =========================================================================
    {
      id: "bien-doi-dai-so",
      group: "algebra-geo",
      title: "Biến đổi đại số & Trung vị tối ưu",
      titleEn: "Algebraic Reformulation & Median",
      complexity: "O(N) hoặc O(N log N)",
      bounds: "N <= 2*10^5 | Kết quả có thể tới 10^18",
      idea: [
        "Tách biến `i, j` về hai vế độc lập hoặc gom đóng góp từng phần tử để phá vòng lặp `O(N^2)`.",
        "Tối ưu `∑|x - a[i]|` đạt tại trung vị `a[n/2]`, còn `∑(x - a[i])^2` đạt tại trung bình cộng."
      ],
      conditions: [
        "Biểu thức tổng đôi có thể khai triển hằng đẳng thức, sắp xếp khử trị tuyệt đối hoặc cô lập chỉ số `i` với `j`.",
        "Cần sắp xếp dãy tăng dần trước khi phá dấu `|a[i] - a[j]|` hoặc lấy trung vị `a[n / 2]`."
      ],
      table: {
        headers: ["Biểu thức `O(N^2)`", "Biến đổi rút gọn", "Độ phức tạp"],
        rows: [
          ["`∑_{i < j} a[i] * a[j]`", "`((∑ a[i])^2 - ∑ a[i]^2) / 2`", "`O(N)`"],
          ["`∑_{i < j} |a[i] - a[j]|`", "Sắp tăng dần: `∑_{i=0..n-1} a[i] * (2i - n + 1)`", "`O(N log N)`"],
          ["Đếm cặp `a[i] - a[j] == i - j`", "Đổi thành `a[i] - i == a[j] - j`, đếm tần suất khóa", "`O(N log N)`"],
          ["Cực tiểu `∑ |x - a[i]|` và `∑ (x - a[i])^2`", "Trung vị `x = a[n / 2]` và trung bình `x = (∑ a[i]) / n`", "`O(N log N)` / `O(N)`"]
        ]
      },
      techniques: [
        {
          label: "Đếm đóng góp theo hệ số (Contribution)",
          detail: "Sau khi sắp tăng dần, `a[i]` đứng sau `i` số nhỏ hơn và trước `n - 1 - i` số lớn hơn nên mang hệ số `2i - n + 1`."
        },
        {
          label: "Cô lập khóa theo chỉ số",
          detail: "Chuyển các hạng tử cùng chỉ số về một vế (VD `a[i] - i = a[j] - j`) rồi gom nhóm bằng `std::map` hoặc sắp xếp."
        },
        {
          label: "Tính chất trung vị cực tiểu hóa `L1`",
          detail: "Dịch `x` sang phải làm tăng khoảng cách tới các điểm bên trái và giảm bên phải, nên cân bằng tối ưu tại trung vị `a[n / 2]`."
        }
      ],
      applications: [
        "Tính tổng khoảng cách Manhattan giữa mọi cặp điểm 2D bằng cách tách riêng trục `x` và trục `y`.",
        "Đưa mọi phần tử dãy về cùng giá trị với tổng chi phí `∑ |x - a[i]|` nhỏ nhất.",
        "Đếm cặp thỏa đẳng thức tuyến tính `a[i] + a[j] == S` hoặc `a[j] - a[i] == j - i`."
      ],
      pitfalls: [
        {
          wrong: "`ans += a[i] * (2 * i - n + 1);` với `int a[i], i, n`",
          right: "`ans += 1LL * a[i] * (2LL * i - n + 1);`",
          note: "Tích `a[i] * (2i - n + 1)` dễ tràn 32-bit `int`."
        },
        {
          wrong: "Dùng trung bình cộng làm nghiệm cho `∑ |x - a[i]|`",
          right: "Sắp xếp dãy và chọn trung vị `a[n / 2]`",
          note: "Trung bình chỉ tối ưu `L2`, sai với tổng trị tuyệt đối `L1`."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Hệ số đóng góp `(2i - n + 1)` tính `∑_{i<j} |a[i] - a[j]|` với `a = [1, 3, 6, 10]` (`n = 4`)",
        blocks: [
          {
            type: "array",
            label: "Dãy sau khi sắp tăng dần `a[0..3]`",
            cells: ["1", "3", "6", "10"],
            indices: ["i = 0", "i = 1", "i = 2", "i = 3"],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Phần tử `a[i]` cộng `+i` lần và trừ `-(n - 1 - i)` lần ⇒ hệ số `2i - n + 1 = 2i - 3`"
          },
          {
            type: "array",
            label: "Hệ số tương ứng của từng phần tử",
            cells: ["-3", "-1", "+1", "+3"],
            indices: ["0 - 3", "1 - 2", "2 - 1", "3 - 0"],
            active: [0, 1],
            done: [2, 3],
            style: "cells"
          },
          {
            type: "arrow",
            text: "Tổng = `1*(-3) + 3*(-1) + 6*(+1) + 10*(+3) = 30` (khớp `2 + 5 + 9 + 3 + 7 + 4 = 30`)"
          }
        ]
      },
      code: {
        headers: "<algorithm>, <vector>",
        snippet: `// Tính tổng a[i] * a[j] với mọi i < j trong O(N)
long long tong_tich_cap(const std::vector<long long>& a) {
    long long tong = 0, tong_bp = 0;
    for (long long x : a) { tong += x; tong_bp += x * x; }
    return (tong * tong - tong_bp) / 2;
}

// Tính tổng |a[i] - a[j]| với mọi i < j trong O(N log N)
long long tong_hieu_tuyet_doi(std::vector<long long> a) {
    std::sort(a.begin(), a.end());
    int n = (int)a.size();
    long long ans = 0;
    for (int i = 0; i < n; ++i) {
        ans += a[i] * (2LL * i - n + 1); // Hệ số đóng góp của a[i]
    }
    return ans;
}`
      }
    },

    // =========================================================================
    // 7. HÌNH HỌC TỌA ĐỘ NGUYÊN
    // =========================================================================
    {
      id: "hinh-hoc-nguyen",
      group: "algebra-geo",
      title: "Hình học tọa độ nguyên",
      titleEn: "Integer Geometry",
      complexity: "O(1) (giao, cross) | O(N) (Shoelace)",
      bounds: "|x|, |y| <= 10^9 → phép nhân dùng long long",
      idea: [
        "Giữ phép so sánh khoảng cách, hướng rẽ và diện tích trên số nguyên 64-bit để tránh sai số `double`.",
        "Giao đoạn 1D, tích có hướng `cross` và công thức Shoelace giải gọn bài toán hình học nguyên."
      ],
      conditions: [
        "Tọa độ đầu vào là số nguyên; các phép nhân hiệu tọa độ cần ép lên `long long` để chứa tới `4 * 10^18`.",
        "Công thức Shoelace yêu cầu danh sách đỉnh đa giác liệt kê theo thứ tự liên tiếp (thuận hoặc ngược chiều kim đồng hồ)."
      ],
      table: {
        headers: ["Bài toán", "Công thức nguyên 100%", "Ghi chú"],
        rows: [
          ["So sánh khoảng cách Euclid", "`dx^2 + dy^2` (không dùng `sqrt`)", "So sánh bình phương tương đương"],
          ["Manhattan ↔ Chebyshev", "`(u, v) = (x + y, x - y)`", "`|dx|+|dy| = max(|du|, |dv|)`"],
          ["Giao 2 đoạn 1D `[l1, r1], [l2, r2]`", "`[max(l1, l2), min(r1, r2)]`", "Giao rỗng nếu `L > R`"],
          ["Tích có hướng `cross(A, B, C)`", "`(xB-xA)(yC-yA) - (yB-yA)(xC-xA)`", "`>0` trái, `<0` phải, `=0` thẳng"],
          ["Diện tích đa giác (Shoelace)", "`2S = |∑ (x_i*y_{i+1} - x_{i+1}*y_i)|`", "Lưu `2S` nguyên, chia `2` lúc cuối"]
        ]
      },
      techniques: [
        {
          label: "Giao 2 hình chữ nhật trục song song",
          detail: "Tách thành giao độc lập trên trục `Ox` và trục `Oy`; diện tích giao là `max(0, min_x - max_x) * max(0, min_y - max_y)`."
        },
        {
          label: "Xoay trục Manhattan sang Chebyshev",
          detail: "Đổi `(x, y)` thành `(x + y, x - y)` giúp tìm khoảng cách Manhattan lớn nhất giữa `N` điểm trong `O(N)` qua `max - min` hai trục."
        },
        {
          label: "Lưu `2S` thay vì `S`",
          detail: "Diện tích tam giác hoặc đa giác nguyên luôn là bội của `0.5`, nên giữ nguyên `2S` dạng `long long` và chỉ in `.0` / `.5` khi xuất."
        }
      ],
      applications: [
        "Kiểm tra 3 điểm thẳng hàng, định hướng đa giác lồi và kiểm tra cắt nhau của hai đoạn thẳng.",
        "Tính diện tích giao/hợp các hình chữ nhật và đa giác đơn trên lưới tọa độ nguyên.",
        "Tìm cặp điểm có khoảng cách Manhattan lớn nhất trong `O(N)`."
      ],
      pitfalls: [
        {
          wrong: "`std::sqrt(dx * dx + dy * dy) <= r`",
          right: "`dx * dx + dy * dy <= 1LL * r * r`",
          note: "Dùng `sqrt` gây sai số dấu phẩy động tại đúng điểm trên biên."
        },
        {
          wrong: "Tính diện tích tam giác bằng `double` công thức Heron",
          right: "Dùng `std::llabs(tich_co_huong(a, b, c))` cho `2S`",
          note: "Heron dùng căn bậc hai mất độ chính xác khi cạnh lớn tới `10^9`."
        }
      ],
      visual: {
        mode: "diagram",
        caption: "Giao 2 đoạn 1D `[2..7]` và `[5..10]` qua `[max(l1, l2), min(r1, r2)]`",
        blocks: [
          {
            type: "array",
            label: "Đoạn 1: `[l1, r1] = [2, 7]`",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
            active: [1, 2, 3, 4, 5, 6],
            muted: [0, 7, 8, 9],
            pointers: [{ idx: 1, text: "l1=2" }, { idx: 6, text: "r1=7" }],
            style: "cells"
          },
          {
            type: "array",
            label: "Đoạn 2: `[l2, r2] = [5, 10]`",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
            active: [4, 5, 6, 7, 8, 9],
            muted: [0, 1, 2, 3],
            pointers: [{ idx: 4, text: "l2=5" }, { idx: 9, text: "r2=10" }],
            style: "cells"
          },
          {
            type: "arrow",
            text: "`L = max(2, 5) = 5`, `R = min(7, 10) = 7` ⇒ vì `L <= R`, giao là `[5..7]`"
          },
          {
            type: "array",
            label: "Đoạn giao `[L, R] = [5, 7]` (độ dài `R - L = 2`, số điểm nguyên `R - L + 1 = 3`)",
            cells: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
            done: [4, 5, 6],
            muted: [0, 1, 2, 3, 7, 8, 9],
            style: "cells"
          }
        ]
      },
      code: {
        headers: "<cstdlib>, <vector>",
        snippet: `struct diem { long long x, y; };

// Tích có hướng AB x AC: >0 rẽ trái, <0 rẽ phải, =0 thẳng hàng
long long tich_co_huong(diem a, diem b, diem c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

// Công thức Shoelace trả về 2 * diện tích đa giác nguyên (O(N))
long long hai_lan_dien_tich(const std::vector<diem>& p) {
    int n = (int)p.size();
    long long tong = 0;
    for (int i = 0; i < n; ++i) {
        int j = (i + 1) % n;
        tong += p[i].x * p[j].y - p[j].x * p[i].y;
    }
    return std::llabs(tong);
}`
      }
    },

    // =========================================================================
    // 8. HỆ CƠ SỐ, CHẴN LẺ & BẤT BIẾN
    // =========================================================================
    {
      id: "co-so-bat-bien",
      group: "algebra-geo",
      title: "Hệ cơ số, Chẵn lẻ & Bất biến",
      titleEn: "Bases, Parity & Invariants",
      complexity: "O(log_b N) | O(N), O(1) bộ nhớ (XOR)",
      bounds: "N <= 10^18 | 2 <= b <= 36",
      idea: [
        "Mọi số nguyên biểu diễn duy nhất trong cơ số `b` qua phép chia lấy dư liên tiếp trong `O(log_b N)`.",
        "Bất biến (chẵn lẻ, tô màu bàn cờ, XOR) giúp kiểm tra khả năng biến đổi trong `O(1)` hoặc `O(N)`."
      ],
      conditions: [
        "Đổi cơ số cần xử lý riêng trường hợp biên `n == 0` để không trả về xâu rỗng.",
        "Tìm bất biến: xác định đại lượng không đổi (hoặc đổi theo quy luật cố định) sau mỗi phép biến đổi hợp lệ."
      ],
      table: {
        headers: ["Khái niệm", "Công thức / Quy tắc", "Độ phức tạp"],
        rows: [
          ["Đổi hệ `10 -> b` (`2 <= b <= 36`)", "Lấy dư `n % b`, chia `n /= b`, đảo ngược kết quả", "`O(log_b N)`"],
          ["Đổi hệ `b -> 10` (Horner)", "`val = val * b + digit(c)` từ trái sang phải", "`O(len)`"],
          ["Căn số học (`digital root`)", "`n == 0 ? 0 : 1 + (n - 1) % 9`", "`O(1)`"],
          ["Bất biến chẵn lẻ & bàn cờ", "Thao tác `+-2` giữ `mod 2`; ô `(i, j)` tô `(i + j) % 2`", "`O(1)`"],
          ["Tính chất phép XOR (`^`)", "`x ^ x = 0`, `x ^ 0 = x`, giao hoán và kết hợp", "`O(N)`, `O(1)` RAM"]
        ]
      },
      techniques: [
        {
          label: "Tô màu bàn cờ `(i + j) % 2`",
          detail: "Mỗi bước đi tới ô kề cạnh đổi màu ô, nên đường đi độ dài `k` luôn bảo toàn tính chẵn lẻ của `(i + j + k)`."
        },
        {
          label: "Triệt tiêu cặp trùng bằng XOR",
          detail: "XOR toàn bộ mảng tự động khử mọi phần tử xuất hiện chẵn lần, giữ lại đúng phần tử xuất hiện lẻ lần với `O(1)` bộ nhớ."
        },
        {
          label: "Bất biến tổng chữ số `mod 9`",
          detail: "Vì `10^k ≡ 1 (mod 9)`, mọi số nguyên luôn đồng dư với tổng chữ số của nó theo `mod 9`, cho ra căn số học trong `O(1)`."
        }
      ],
      applications: [
        "Kiểm tra nhanh trạng thái đích có đạt được sau chuỗi thao tác cộng/trừ hoặc đổi chỗ trên lưới hay không.",
        "Tìm phần tử xuất hiện lẻ lần hoặc tìm số bị thiếu trong hoán vị `1..n` bằng `O(1)` bộ nhớ phụ.",
        "Chuyển đổi giữa hệ nhị phân, bát phân, thập lục phân và kiểm tra tính đối xứng theo cơ số `b`."
      ],
      pitfalls: [
        {
          wrong: "Vòng lặp `while (n > 0)` đổi cơ số không kiểm tra `n == 0`",
          right: "Trả về `\"0\"` ngay đầu hàm khi `n == 0`",
          note: "Nếu thiếu nhánh `n == 0`, hàm trả về xâu rỗng thay vì `\"0\"`."
        },
        {
          wrong: "Dùng `n % 9` làm căn số học cho bội của `9`",
          right: "`(n == 0) ? 0 : 1 + (n - 1) % 9`",
          note: "Với `n = 18`, `18 % 9 = 0`, sai căn số học `9`."
        }
      ],
      code: {
        headers: "<algorithm>, <string>, <vector>",
        snippet: `// Đổi số nguyên không âm n từ hệ 10 sang hệ cơ số b (2 <= b <= 36)
std::string doi_co_so(long long n, int b) {
    if (n == 0) return "0";
    const std::string CHU_SO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    std::string kq;
    for (; n > 0; n /= b) kq.push_back(CHU_SO[n % b]);
    std::reverse(kq.begin(), kq.end());
    return kq;
}

// Tìm phần tử xuất hiện lẻ lần bằng XOR (O(N), O(1) bộ nhớ)
long long tim_phan_tu_le_lan(const std::vector<long long>& a) {
    long long ans = 0;
    for (long long x : a) ans ^= x; // Mọi cặp trùng tự triệt tiêu (x ^ x = 0)
    return ans;
}`
      }
    }
  ]
};
