# Kết quả rà soát đáp án

Ngày 2026-12-25. Rà 422 câu của hai bài (Định giá doanh nghiệp 135 câu, Tài chính quốc tế 287 câu) bằng 11 agent tự giải lại, rồi 9 agent khác phản biện 33 mục bị báo.

Số câu trong tệp này là số thứ tự trong đề đã chuyển (tests/*.md), không phải số trong tệp gốc.

| Kết luận | Số mục |
|---|---|
| Lỗi được xác nhận | 10 |
| Chưa kết luận được, phụ thuộc giáo trình | 11 |
| Bị bác, đáp án trong đề đứng vững | 12 |

**Giới hạn:** các agent không có giáo trình của trường. Câu lý thuyết được đối chiếu với kiến thức chuẩn và nguồn trên web; đáp án theo cách diễn đạt riêng của giáo trình có thể khác. Chưa có thay đổi nào được áp vào đề.

## Lỗi được xác nhận

### Định giá doanh nghiệp, câu 10

**Hệ số giá trị thị trường/giá trị kế toán là gì?**

- A. Là chỉ tiêu so sánh giá của một cổ phiếu với giá trị kế toán (mệnh giá) của chính cổ phiếu đó ← đáp án trong đề
- B. Là chỉ tiêu cho biết giá trị tài sản hữu hình của DN còn lại là bao nhiêu, nếu ngay lập tức DN ngừng hoạt động, không kinh doanh nữa
- C. Là chỉ tiêu đo lường mối quan hệ giữa giá thị trường của cổ phiếu và thu nhập trên mỗi cổ phiếu
- D. Là chỉ tiêu so sánh giá của cổ phiếu với giá trị ghi sổ của cổ phiếu đó

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** "Hệ số giá trị thị trường/giá trị kế toán" chính là P/B, mà DG-8 đã chấm lựa chọn "so sánh giá của cổ phiếu với giá trị ghi sổ của cổ phiếu đó" là đúng; lựa chọn y hệt này lại có mặt ở DG-10 (D) nhưng bị coi là sai. Giá trị kế toán và giá trị ghi sổ là một (book value). Đáp án A còn chú thích "giá trị kế toán (mệnh giá)", trong khi mệnh giá không phải là giá trị kế toán của cổ phiếu, nên theo định nghĩa chuẩn D chính xác hơn A. Có thể giáo trình của trường viết đúng như A, nhưng hai câu DG-8 và DG-10 đang mâu thuẫn nhau; nên đổi đáp án sang D hoặc sửa lựa chọn D của DG-10. Chưa tra cứu nguồn ngoài.
- **Người phản biện:** Không bảo vệ được đáp án A là đáp án duy nhất. Hệ số giá trị thị trường/giá trị kế toán chính là P/B (giá trị kế toán = giá trị ghi sổ = book value). Lựa chọn D của DG-10 trùng nguyên văn với lựa chọn được chấm đúng ở DG-8 (đã đọc đề gốc trong batch-01.json), nên D chắc chắn là một mô tả đúng. Lựa chọn A lại chú thích "giá trị kế toán (mệnh giá)", trong khi mệnh giá là con số quy ước (thường 10.000 đồng), khác giá trị sổ sách trên mỗi cổ phiếu = vốn chủ sở hữu / số cổ phiếu lưu hành. Đã tìm web hai lượt: không thấy giáo trình hay nguồn nào định nghĩa hệ số này theo mệnh giá hoặc dùng cụm "giá trị kế toán (mệnh giá)"; các nguồn phổ thông đều định nghĩa P/B là giá thị trường so với giá trị sổ sách. Có thể A là nguyên văn giáo trình của trường, nhưng chưa xác minh được, và kể cả vậy D vẫn đúng nên câu có hai đáp án chấp nhận được.
- **Đáp án đề xuất:** D (hoặc chấp nhận cả A và D; nên sửa lựa chọn D của DG-10 để hết trùng với DG-8)
- **Nguồn:** Đối chiếu nội bộ DG-8 và DG-10 trong batch-01.json; định nghĩa P/B và giá trị sổ sách: https://www.ebc.com/vi/forex/264263.html , https://vn.tradingview.com/support/solutions/43000670330/ ; mệnh giá: https://luatminhkhue.vn/menh-gia-la-gi.aspx

### Tài chính quốc tế, câu 112

**Loại cán cân thanh toán quốc tế nào ảnh hưởng đến sự biến động của tỷ giá hối đoái:**

- A. Cán cân thanh toán quốc tế tại một thời điểm nhất định
- B. Cán cân thanh toán quốc tế tại một thời kỳ nhất định ← đáp án trong đề
- C. Cán cân thanh toán quốc tế dư thừa sẽ tác động đến tỷ giá hối đoái
- D. Tăng lên

- **Loại:** Đáp án sai
- **Người rà soát:** Theo cách trình bày quen thuộc của giáo trình Tài chính quốc tế Việt Nam, cán cân thanh toán quốc tế có hai loại: trong một thời kỳ (ghi các khoản đã thu, đã chi) và tại một thời điểm nhất định (các khoản sẽ thu, sẽ chi ngay tại thời điểm đó). Loại tại một thời điểm phản ánh cung cầu ngoại tệ thực tế nên mới là loại ảnh hưởng trực tiếp đến biến động tỷ giá. Đáp án nên là A. Chưa tra được nguồn trực tuyến, nhận định dựa trên kiến thức giáo trình nên để mức trung bình. Ngoài ra lựa chọn D ("Tăng lên") là mảnh câu lạc đề, không ảnh hưởng việc chọn đáp án.
- **Người phản biện:** Không bảo vệ được đáp án B. Giáo trình Việt Nam chia cán cân thanh toán quốc tế thành hai loại: trong một thời kỳ (các khoản đã thu, đã chi, mang tính thống kê) và tại một thời điểm nhất định (các khoản đã và sẽ thu, chi đến hạn đúng thời điểm đó). Loại tại một thời điểm mới phản ánh cung cầu ngoại hối thực tế trên thị trường, nên là loại ảnh hưởng trực tiếp đến biến động tỷ giá. Tìm trên web không thấy nguồn nào ủng hộ B; một tài liệu tìm được có nhắc cách chia thời kỳ/thời điểm với kết quả 'đã (sẽ)' thu, khớp cách trình bày này. Hạn chế: tôi không mở được nguyên văn giáo trình, cũng không tìm thấy đáp án gốc của câu này trên mạng; kết luận dựa trên trí nhớ về giáo trình Thanh toán quốc tế (Đinh Xuân Trình), nên đối chiếu lại với giáo trình Học viện Tài chính. Lựa chọn D ('Tăng lên') là mảnh lạc đề, C là mệnh đề chứ không phải một loại cán cân.
- **Đáp án đề xuất:** A
- **Nguồn:** Không có nguồn trực tuyến xác nhận nguyên văn. Dựa trên trí nhớ về giáo trình Thanh toán quốc tế (Đinh Xuân Trình), chưa kiểm chứng được. Tài liệu có nhắc cách chia thời kỳ/thời điểm: https://www.international-arbitration-attorney.com/wp-content/uploads/arbitrationlawchuong4.pdf ; https://www.dnse.com.vn/hoc/can-can-thanh-toan-quoc-te-balance-of-payment-la-gi

### Tài chính quốc tế, câu 77

**Các thành viên nào sau đây không được tham gia giao dịch trực tiếp trên thị trường liên ngân hàng:**

- A. Các nhà đầu tư và kinh doanh xuất nhập khẩu ← đáp án trong đề
- B. Các ngân hàng thương mại
- C. Các công ty chứng khoán
- D. Các gia đình có nhu cầu chuyển đổi kiều hối, tham quan du lịch

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Thị trường liên ngân hàng chỉ gồm NHTW, NHTM và môi giới. Nhà đầu tư và doanh nghiệp xuất nhập khẩu (A) không được giao dịch trực tiếp, nhưng hộ gia đình đổi kiều hối, du lịch (D) cũng không, và công ty chứng khoán (C) thường cũng không. Đề chỉ nhận A nên có hơn một lựa chọn đúng.
- **Người phản biện:** Giải lại độc lập: thành viên giao dịch trực tiếp trên thị trường liên ngân hàng là NHTW, NHTM (và môi giới làm trung gian). Nhà đầu tư, doanh nghiệp xuất nhập khẩu (A) không được vào trực tiếp, nhưng hộ gia đình đổi kiều hối, du lịch (D) cũng vậy, thậm chí còn rõ hơn; công ty chứng khoán (C) không phải ngân hàng nên cũng không là thành viên. Không tìm ra cách hiểu nào làm A đúng mà D sai. Tìm web không thấy đề gốc hay giáo trình nào bảo vệ riêng A; có thể đề gốc mất một phương án gộp. Đáp án A không sai nhưng không phải duy nhất.
- **Đáp án đề xuất:** nhiều hơn một (A, C, D)
- **Nguồn:** Không tìm được nguồn giáo trình khớp câu này; kết luận dựa trên định nghĩa chuẩn về thị trường liên ngân hàng.

### Tài chính quốc tế, câu 89

**Sự biến động của tỷ giá hối đoái có ảnh hưởng đến:**

- A. Các doanh nghiệp có nhiều hàng hóa xuất khẩu
- B. Các doanh nghiệp có nhiều hàng hóa nhập khẩu
- C. Các doanh nghiệp kinh doanh xuất nhập khẩu hàng hóa ← đáp án trong đề
- D. Các nhà đầu tư tài chính quốc tế

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Biến động tỷ giá ảnh hưởng đến cả doanh nghiệp xuất khẩu, doanh nghiệp nhập khẩu và nhà đầu tư tài chính quốc tế. Lựa chọn C bao trùm A và B, nhưng D cũng đúng mà đề không có phương án "tất cả đều đúng".
- **Người phản biện:** Biến động tỷ giá tác động tới doanh nghiệp xuất khẩu, nhập khẩu và cả nhà đầu tư tài chính quốc tế (rủi ro tỷ giá của danh mục ngoại tệ). C gộp được hai lựa chọn về xuất khẩu và nhập khẩu nên là đáp án "tốt nhất" trong nhóm doanh nghiệp, nhưng không có cách hiểu nào làm D sai. Đề không có phương án "tất cả" nên có hơn một lựa chọn đúng. Tìm web không thấy đề gốc hay lời giải nào loại D.
- **Đáp án đề xuất:** nhiều hơn một (C và D)
- **Nguồn:** Không tìm được đề gốc; kết luận dựa trên kiến thức chuẩn về rủi ro tỷ giá.

### Tài chính quốc tế, câu 232

**Ràng buộc thuế quan trong WTO là:**

- A. Các nước thành viên không quy định nhiều mức thuế
- B. Các nước thành viên phải giảm thuế quan xuống mức 0%
- C. Các nước thành viên cam kết về việc giảm mức thuế và khống chế mức thuế trần ← đáp án trong đề
- D. Các nước thành viên không được đánh thuế vượt quá mức thuế suất ràng buộc

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Ràng buộc thuế quan (tariff binding) theo WTO là cam kết không nâng thuế vượt mức thuế suất ràng buộc (mức trần), đúng như lựa chọn D. Lựa chọn C (cam kết giảm thuế và khống chế mức trần) cũng diễn đạt cùng ý. Hai lựa chọn đều đúng, D còn sát định nghĩa hơn.
- **Người phản biện:** Định nghĩa chuẩn của ràng buộc thuế quan (tariff binding): mức thuế ràng buộc là mức MFN tối đa, thành viên có thể áp thấp hơn nhưng không được vượt. Đó đúng nguyên văn lựa chọn D. Lựa chọn C thêm ý "cam kết giảm mức thuế", vốn là kết quả đàm phán cắt giảm chứ không phải bản chất của ràng buộc (ràng buộc có thể ở mức cao hơn thuế đang áp dụng). Không thể coi D là sai, nên câu có ít nhất hai đáp án đúng và D sát định nghĩa hơn; đáp án C không bảo vệ được như đáp án duy nhất.
- **Đáp án đề xuất:** D (C chỉ chấp nhận được theo cách diễn đạt của giáo trình)
- **Nguồn:** World Bank WITS - Types of Tariffs (bound tariff); EPRS "Understanding import tariffs under WTO law" (2025); trungtamwto.vn - Cam kết ràng buộc thuế nhập khẩu

### Tài chính quốc tế, câu 142

**Để thu hút đầu tư trực tiếp của nước ngoài (FDI), các nước đang phát triển có thể sử dụng biện pháp nào dưới đây để tác động đến Chính sách tiền tệ Quốc gia?**

- A. Tăng lãi suất tín dụng đầu tư, giảm tỷ giá đồng nội tệ
- B. Giảm lãi suất tín dụng, tăng giá đồng nội tệ ← đáp án trong đề
- C. Tăng lãi suất tín dụng, tăng giá nội tệ
- D. Giảm lãi suất tín dụng, giảm giá đồng ngoại tệ

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Hai lựa chọn 'Giảm lãi suất tín dụng, tăng giá đồng nội tệ' và 'Giảm lãi suất tín dụng, giảm giá đồng ngoại tệ' có cùng nội dung kinh tế (ngoại tệ giảm giá tức là nội tệ tăng giá), nên không thể chỉ một trong hai đúng. Ngoài ra theo lý thuyết chuẩn, nội tệ tăng giá làm tài sản và chi phí ở nước sở tại đắt hơn với nhà đầu tư nước ngoài, không khuyến khích FDI; phương án hợp lý thường là giảm lãi suất và giảm giá nội tệ, vốn không có trong 4 lựa chọn. Có thể đề gốc bị chép sai một lựa chọn. Tìm trên web thấy câu này ở VietJack nhưng không đọc được đáp án, nên chưa đối chiếu được với đề gốc.
- **Người phản biện:** Tự giải lại: cả B và D đều là 'giảm lãi suất tín dụng'; phần còn lại 'tăng giá đồng nội tệ' và 'giảm giá đồng ngoại tệ' là cùng một biến động tỷ giá nhìn từ hai phía, nên không thể B đúng mà D sai. Không tìm được cách hiểu nào tách được hai lựa chọn. Trang VietJack có câu này nhưng nội dung tải về bị cắt sau lựa chọn A, không đọc được đáp án, nên không đối chiếu được đề gốc (nhiều khả năng một lựa chọn bị chép sai). Đáp án B không bảo vệ được như đáp án duy nhất.
- **Đáp án đề xuất:** Không xác định được một đáp án duy nhất: B và D trùng nghĩa về tỷ giá; cần đối chiếu đề gốc
- **Nguồn:** https://khoahoc.vietjack.com/question/1106392/de-thu-hut-dau-tu-truc-tiep-cua-nuoc-ngoai-fdi-cac-nuoc-dang-phat-trien-co-the-su-dung-bien-phap-nao

### Tài chính quốc tế, câu 168

**Doanh nghiệp 100% vốn nước ngoài có các đặc điểm sau:**

- A. Được thành lập dưới hình thức công ty TNHH
- B. Là pháp nhân được thành lập và hoạt động theo pháp luật nước sở tại
- C. Hoạt động dưới sự chi phối của luật pháp nước sở tại
- D. Đáp án 1 và 3 đúng ← đáp án trong đề

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Đáp án trong đề chỉ nhận ý 1 (thành lập dưới hình thức công ty TNHH) và ý 3 (hoạt động dưới sự chi phối của luật pháp nước sở tại), nhưng ý 2 'Là pháp nhân được thành lập và hoạt động theo pháp luật nước sở tại' cũng đúng và gần như trùng nghĩa với ý 3. Cả ba ý đều đúng mà không có lựa chọn 'tất cả'. Có thể ý 2 trong đề gốc là một câu sai (ví dụ 'pháp nhân của nước đầu tư') và đã bị chép lại sai. Tìm trên web không thấy đề gốc kèm đáp án.
- **Người phản biện:** Ý 2 'là pháp nhân được thành lập và hoạt động theo pháp luật nước sở tại' là đặc điểm đúng của doanh nghiệp 100% vốn nước ngoài và bao hàm luôn ý 3 (chịu sự chi phối của pháp luật nước sở tại). Các bài tư vấn pháp lý tìm được đều mô tả loại hình này là công ty TNHH, có tư cách pháp nhân theo pháp luật Việt Nam, chịu điều chỉnh của pháp luật Việt Nam. Không có căn cứ nào để nhận ý 3 mà loại ý 2. Không tìm thấy đề gốc kèm đáp án trên web; có thể ý 2 trong đề gốc là câu sai và bị chép lại sai.
- **Đáp án đề xuất:** Cả ba ý 1, 2, 3 đều đúng; không có lựa chọn phù hợp (D chỉ đúng một phần)
- **Nguồn:** https://luatminhkhue.vn/dau-tu-thanh-lap-doanh-nghiep-100-von-dau-tu-nuoc-ngoai.aspx

### Tài chính quốc tế, câu 284

**Thiệt hại nào dưới đây phải bồi hoàn trong bảo hiểm trách nhiệm dân sự đối với người thứ ba?**

- A. Thiệt hại về hành lý, hàng hóa, tư trang, án phí dân sự và các chi phí hợp lý
- B. Thiệt hại do gây thương vong cho người thứ ba, thiệt hại về tài sản của người thứ ba
- C. Thiệt hại về tài sản của người thứ ba do máy bay hoặc vật thể rơi ra từ máy bay
- D. Đáp án 1 và 2 ← đáp án trong đề

- **Loại:** Đáp án sai
- **Người rà soát:** Đề hỏi riêng trách nhiệm dân sự đối với người thứ ba: đó là thương vong và thiệt hại tài sản của người thứ ba. Thiệt hại về hành lý, hàng hóa, tư trang thuộc trách nhiệm đối với hành khách, không phải người thứ ba, nên đáp án gộp "1 và 2" là sai. Lựa chọn về tài sản người thứ ba do máy bay hoặc vật thể rơi cũng đúng một phần vì là tập con của lựa chọn nên chọn. "Đáp án 1 và 2" gọi theo vị trí, sẽ sai nghĩa khi web xáo thứ tự.
- **Người phản biện:** Đề chỉ hỏi trách nhiệm dân sự đối với người thứ ba. Lựa chọn về hành lý, hàng hóa, tư trang thuộc trách nhiệm đối với hành khách, nên đáp án gộp không đứng được. Nhiều khả năng đáp án D bị chép từ TC-273, nơi đề hỏi gộp cả hai loại trách nhiệm. Không tìm được nguyên văn giáo trình; kết luận dựa trên câu chữ của đề.
- **Đáp án đề xuất:** B

### Tài chính quốc tế, câu 273

**Đối với bảo hiểm trách nhiệm dân sự của người được bảo hiểm đối với hành khách, hành lý, hàng hóa và tư trang của hành khách đối với người thứ ba, bao gồm:**

- A. Thiệt hại về hành lý, hàng hóa, tư trang, án phí dân sự và các chi phí hợp lý
- B. Thiệt hại do gây thương vong cho người thứ ba, thiệt hại về tài sản của người thứ ba do máy bay hoặc vật thể rơi từ máy bay gây ra
- C. Thiệt hại về tài sản của người thứ ba do máy bay hoặc vật thể rơi ra
- D. Đáp án 1 và 2 ← đáp án trong đề

- **Loại:** Đề có vấn đề
- **Người rà soát:** Đề gộp lẫn hai loại trách nhiệm (đối với hành khách, hành lý, tư trang và đối với người thứ ba) trong một câu, khó hiểu đang hỏi gì. Đáp án "Đáp án 1 và 2" gọi theo vị trí lựa chọn, sẽ sai nghĩa khi web xáo thứ tự. Lựa chọn thứ ba là tập con của lựa chọn thứ hai nên cũng đúng một phần. Gần trùng nội dung với TC-284.
- **Người phản biện:** Đáp án D vẫn là cách hiểu hợp lý nhất vì đề gộp cả trách nhiệm với hành khách lẫn với người thứ ba. Nhưng lỗi chất lượng là thật: câu dẫn lủng củng, "Đáp án 1 và 2" gọi theo vị trí nên sai nghĩa khi web xáo thứ tự, và một lựa chọn là tập con của lựa chọn khác. Cần sửa câu chữ, không cần đổi đáp án.
- **Đáp án đề xuất:** D

### Tài chính quốc tế, câu 285

**Khi tiến hành bồi thường tái bảo hiểm cần phải xác định các yếu tố cơ bản nào sau đây?**

- A. Thiệt hại phải bồi thường, xem xét bảng kê khai thiệt hại, thông báo thanh toán, thời hạn thanh toán, thiệt hại cần thanh toán ngay ← đáp án trong đề
- B. Thiệt hại phải bồi thường, xem xét bảng kê khai thiệt hại, thông báo thanh toán, thời hạn thanh toán
- C. Thiệt hại phải bồi thường, thông báo thanh toán, thời hạn thanh toán, thiệt hại cần thanh toán ngay
- D. Xem xét bảng kê khai thiệt hại, thông báo thanh toán, thời hạn thanh toán, thiệt hại cần thanh toán ngay

- **Loại:** Đề có vấn đề
- **Người rà soát:** Câu trùng gần như nguyên văn với TC-278 (cùng đề, cùng bốn lựa chọn, cùng đáp án). Đáp án không sai, chỉ nên gộp hoặc bỏ một câu.
- **Người phản biện:** Đã đối chiếu trong tệp: TC-285 và TC-278 cùng nội dung đề, cùng bốn lựa chọn (chỉ khác vài chữ), cùng đáp án A. Đáp án không sai; lỗi là trùng câu, nên gộp hoặc bỏ một câu.
- **Đáp án đề xuất:** A

## Chưa kết luận được

### Tài chính quốc tế, câu 5

**Các quan hệ nào sau đây không có liên quan đến TCQT:**

- A. Quan hệ đầu tư trực tiếp và gián tiếp
- B. Quan hệ chuyển giao công nghệ và thuê mướn chuyên gia
- C. Quan hệ cân đối giữa hàng hóa và tiền tệ
- D. Quan hệ chính trị, quân sự, văn hóa, ngoại giao ← đáp án trong đề

- **Loại:** Đáp án sai
- **Người rà soát:** Quan hệ chính trị, quân sự, văn hóa, ngoại giao giữa các nước chính là một trong các cơ sở làm nảy sinh TCQT (chính đề này cũng coi quan hệ kinh tế - chính trị đối ngoại là tiền đề ở TC-3, và coi 'quan hệ chính trị văn hóa đối ngoại' là có liên quan ở TC-8). Lựa chọn không liên quan là 'Quan hệ cân đối giữa hàng hóa và tiền tệ', vốn là cân đối vĩ mô trong nước, cùng kiểu với đáp án 'tích lũy và tiêu dùng' ở TC-4. Chưa đối chiếu được với giáo trình gốc.
- **Người phản biện:** Không tìm được câu này kèm đáp án ở nguồn nào để bảo vệ đáp án D. Có thể biện hộ cho D: quan hệ chính trị, quân sự, văn hóa, ngoại giao tự thân không phải quan hệ tài chính, còn cân đối hàng - tiền liên quan TCQT qua tỷ giá, lạm phát. Nhưng chính bộ đề lại coi 'quan hệ chính trị văn hóa đối ngoại' là có liên quan (TC-8), coi 'quan hệ kinh tế - chính trị đối ngoại' là tiền đề (TC-3), và ở câu song sinh TC-4 đáp án là một cân đối vĩ mô trong nước (tích lũy - tiêu dùng), cùng kiểu với lựa chọn C ở câu này. Theo mạch đó C hợp lý hơn D, song không có giáo trình gốc nên chưa kết luận chắc.
- **Đáp án đề xuất:** C (nghiêng về), chưa đối chiếu được giáo trình

### Tài chính quốc tế, câu 29

**Nhận định nào sau đây về vai trò của TCQT là sai:**

- A. Phân phối các nguồn lực giữa các quốc gia
- B. Tạo điều kiện cho các quốc gia phát triển kinh tế - xã hội
- C. Góp phần nâng cao hiệu quả sử dụng các nguồn lực
- D. Góp phần điều chỉnh các quan hệ kinh tế vĩ mô của các quốc gia ← đáp án trong đề

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Cả bốn lựa chọn đều là vai trò thường được nêu của TCQT. Đáp án trong đề coi 'góp phần điều chỉnh các quan hệ kinh tế vĩ mô' là sai, trong khi TC-33 lại coi 'là động lực điều chỉnh cơ cấu kinh tế ở tầm vĩ mô' là đúng, hai câu gần như mâu thuẫn nhau. Phụ thuộc cách diễn đạt của giáo trình.
- **Người phản biện:** Hai nguồn mâu thuẫn. VietJack (bộ 550+ câu TCQT) có đúng câu này với thứ tự lựa chọn khác và ghi 'Chọn đáp án D', ở đó D là 'Góp phần nâng cao hiệu quả sử dụng các nguồn lực', còn 'điều chỉnh các quan hệ kinh tế vĩ mô' là C. Tuy nhiên cả 5 câu VietJack tôi mở đều ghi D nên độ tin cậy của nguồn này thấp, và không rõ bản nào đã xáo thứ tự. Về nội dung, phân phối nguồn lực, tạo điều kiện phát triển, nâng cao hiệu quả sử dụng nguồn lực là các vai trò quen thuộc của TCQT, nên đáp án của đề (điều chỉnh quan hệ kinh tế vĩ mô) vẫn bảo vệ được; nhưng nó vênh với TC-33. Không có giáo trình gốc để phân xử.
- **Đáp án đề xuất:** D theo đề; nguồn VietJack lại chọn 'Góp phần nâng cao hiệu quả sử dụng các nguồn lực' (C theo thứ tự của đề này)
- **Nguồn:** https://khoahoc.vietjack.com/question/1099612/nhan-dinh-nao-sau-day-ve-vai-tro-cua-tcqt-la-sai-a-tao-dieu-kien-cho-cac-quoc-gia-phat-trien-kinh-te

### Tài chính quốc tế, câu 96

**Ai có quyết định đồng tiền một quốc gia nào đó là đồng tiền tự do chuyển đổi?**

- A. Tự chính phủ nước đó quyết định
- B. IMF
- C. WB
- D. Thị trường tài chính quốc tế quyết định ← đáp án trong đề

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Về pháp lý, chính phủ mỗi nước tự quyết định cho đồng tiền của mình chuyển đổi tự do (chấp nhận Điều VIII Điều lệ IMF, bỏ hạn chế ngoại hối). Thị trường chỉ quyết định đồng tiền có được chấp nhận rộng rãi hay không. Đáp án D có thể đúng theo cách diễn đạt riêng của giáo trình nên phụ thuộc giáo trình.
- **Người phản biện:** Có hai cách hiểu đều hợp lý. Về pháp lý, tính chuyển đổi do luật quản lý ngoại hối của nước phát hành quy định, ủng hộ lựa chọn chính phủ. Về thực tế, một đồng tiền chỉ thành tự do chuyển đổi khi thị trường quốc tế chấp nhận rộng rãi, chính phủ không tự tuyên bố mà thành được, ủng hộ đáp án trong đề. IMF và WB không quyết định việc này. Tìm web không thấy giáo trình hay đề gốc nào xác nhận bên nào, nên không bác được đáp án D mà cũng không khẳng định được; phụ thuộc cách diễn đạt của giáo trình.
- **Đáp án đề xuất:** D theo đề (A nếu xét về pháp lý)
- **Nguồn:** Không tìm được nguồn xác nhận.

### Tài chính quốc tế, câu 228

**Liên minh kinh tế phát triển hơn liên minh thuế quan ở chỗ:**

- A. Có biểu thuế quan chung
- B. Có đồng tiền chung và điều phối thống nhất chính sách kinh tế vĩ mô ← đáp án trong đề
- C. Tự do di chuyển các yếu tố sản xuất
- D. Các nước thành viên miễn giảm thuế quan của hàng hóa do mình sản xuất khi nhập vào thị trường của nhau

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Liên minh kinh tế bao hàm thị trường chung nên tự do di chuyển các yếu tố sản xuất (C) cũng là điểm hơn liên minh thuế quan. Đáp án B lại nêu "đồng tiền chung", vốn là đặc trưng của liên minh tiền tệ, bậc mà TC-227 xếp riêng và cao hơn liên minh kinh tế. B chỉ đúng nếu giáo trình gộp liên minh kinh tế với liên minh tiền tệ; phụ thuộc giáo trình.
- **Người phản biện:** Theo phân bậc chuẩn, liên minh kinh tế = thị trường chung + hài hòa chính sách kinh tế, nên tự do di chuyển yếu tố sản xuất (C) cũng là điểm hơn liên minh thuế quan. Phần "điều phối thống nhất chính sách kinh tế vĩ mô" trong B là nét riêng của liên minh kinh tế, nhưng "đồng tiền chung" lại thuộc liên minh tiền tệ, bậc mà TC-227 xếp riêng và cao hơn. B chỉ là đáp án tốt nhất nếu giáo trình mô tả liên minh kinh tế có đồng tiền chung (TC-229 cũng coi liên minh kinh tế là bậc cao nhất). Tìm web không ra nguyên văn giáo trình nên không kết luận được.
- **Đáp án đề xuất:** B (theo giáo trình); C cũng đúng theo định nghĩa chuẩn
- **Nguồn:** Wikipedia: Economic union, Economic integration; đối chiếu TC-227, TC-229 trong batch-11.json

### Tài chính quốc tế, câu 245

**Nhận định nào không đúng?**

- A. Thuế quan là một hình thức phân phối lại thu nhập từ người tiêu dùng phải trả giá cao sang người sản xuất là người được nhận giá cao
- B. Thuế quan là một trong những hình thức hạn chế mậu dịch có từ lâu đời nhất
- C. Thuế quan là một công cụ hạn chế quan hệ thương mại quốc tế ← đáp án trong đề
- D. Thuế quan góp phần làm tăng ngân sách chính phủ

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Đề hỏi nhận định không đúng, nhưng C (thuế quan là công cụ hạn chế quan hệ thương mại quốc tế) về bản chất vẫn đúng và gần như trùng ý với B (thuế quan là hình thức hạn chế mậu dịch lâu đời nhất). Cả bốn nhận định đều có thể coi là đúng. C chỉ sai nếu giáo trình dùng chữ "điều tiết" thay cho "hạn chế"; phụ thuộc giáo trình.
- **Người phản biện:** Giải lại độc lập: A đúng (thuế quan chuyển thặng dư từ người tiêu dùng sang nhà sản xuất), B đúng, D đúng (tăng thu ngân sách). C cũng đúng theo cách hiểu thông thường vì thuế quan được xếp vào nhóm công cụ hạn chế thương mại, và gần như trùng ý với B. Cách duy nhất bảo vệ đáp án C là giáo trình coi thuế quan là công cụ "điều tiết" chứ không "hạn chế quan hệ" thương mại, hoặc câu gốc bị chép sai chữ. Không tìm được nguồn giáo trình nào xác nhận, nên không bảo vệ được chắc chắn mà cũng không có đáp án thay thế.
- **Đáp án đề xuất:** C chỉ khi giáo trình ghi rõ; về kinh tế học cả bốn nhận định đều đúng
- **Nguồn:** luatminhkhue.vn - công cụ và biện pháp của chính sách thương mại quốc tế (xếp thuế quan vào nhóm hạn chế thương mại); không tìm thấy nguyên văn giáo trình

### Định giá doanh nghiệp, câu 97

**Tính số lượng CP phổ thông lưu hành bình quân năm N của công ty X?**

- A. 3.113.333 CP
- B. 3.163.333 CP
- C. 3.203.333 CP ← đáp án trong đề
- D. 3.480.000 CP

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Đáp án C khớp lời giải: 3.000.000 + 400.000×6/12 - 100.000×5/12 + 180.000×3/12 = 3.203.333 CP. Tuy nhiên theo VAS 30 / IAS 33, cổ phiếu trả cổ tức không làm tăng nguồn lực nên phải điều chỉnh hồi tố cho cả kỳ, không nhân trọng số thời gian: 3.158.333 + 180.000 = 3.338.333 CP (hoặc 3.158.333 × 1,06 = 3.347.833 CP), không có trong lựa chọn. Phụ thuộc giáo trình: nếu giáo trình của trường tính trọng số thời gian cho cổ tức bằng cổ phiếu thì giữ C.
- **Người phản biện:** Tính lại theo trọng số thời gian: 3.000.000 + 400.000×6/12 - 100.000×5/12 + 180.000×3/12 = 3.203.333 CP, khớp C. Đây là lựa chọn duy nhất ra được từ dữ kiện: A = 3.113.333 và B = 3.163.333 không ứng với cách tính chuẩn nào, D = 3.480.000 là số cuối năm. Cách điều chỉnh hồi tố theo VAS 30 / IAS 33 cho 3.338.333 hoặc 3.347.833, đều không có trong lựa chọn, nên đề rõ ràng soạn theo cách nhân trọng số thời gian cho cổ phiếu trả cổ tức. Trong phạm vi đề thì C là đáp án phải chọn, nhưng cách tính này trái chuẩn mực kế toán. Tôi chưa kiểm tra được giáo trình của trường nên không kết luận được ai đúng.
- **Đáp án đề xuất:** C
- **Nguồn:** VAS 30 / IAS 33 (dẫn theo kiến thức chung, chưa tra lại văn bản)

### Tài chính quốc tế, câu 148

**Nhận thức nào sau đây chưa đúng về đầu tư trực tiếp nước ngoài:**

- A. Đầu tư trực tiếp nước ngoài luôn có tác động tích cực với sự phát triển của các quốc gia
- B. Đầu tư trực tiếp nước ngoài chỉ có tác động tích cực đối với các nước đang phát triển ← đáp án trong đề
- C. Đầu tư trực tiếp nước ngoài góp phần phát triển nguồn nhân lực và tạo thêm việc làm có thu nhập cao cho nước tiếp nhận đầu tư
- D. Thu hút đầu tư trực tiếp nước ngoài giúp cải thiện nguồn thu cho NSNN của nước tiếp nhận đầu tư

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Đề hỏi nhận thức CHƯA đúng. Cả 'FDI luôn có tác động tích cực với sự phát triển của các quốc gia' và 'FDI chỉ có tác động tích cực đối với các nước đang phát triển' đều sai, vì FDI có cả mặt hạn chế (chính các câu TC-149, TC-155 trong lô này khẳng định điều đó). Có hai lựa chọn thỏa yêu cầu của đề.
- **Người phản biện:** Về logic người rà soát có lý: cả 'FDI luôn có tác động tích cực' và 'FDI chỉ có tác động tích cực đối với các nước đang phát triển' đều là nhận định tuyệt đối, sai. Tuy nhiên đoạn trích kết quả tìm kiếm của VietJack cho cùng câu này ghi đáp án là lựa chọn 'chỉ có tác động tích cực đối với các nước đang phát triển' (ở đó xếp là D), tức trùng nội dung với đáp án B trong đề. Tôi không mở được lời giải đầy đủ trên trang (nội dung bị cắt). Đáp án trong đề khớp ngân hàng gốc nhưng câu hỏi vẫn có hai lựa chọn sai; nên giữ B và ghi chú câu mơ hồ.
- **Đáp án đề xuất:** B
- **Nguồn:** https://khoahoc.vietjack.com/question/1106404/nhan-thuc-nao-sau-daychua-dung-ve-dau-tu-truc-tiep-nuoc-ngoai-a-dau-tu-truc-tiep-nuoc-ngoai-luon-co

### Tài chính quốc tế, câu 141

**Bản chất của đầu tư trực tiếp nước ngoài FDI là:**

- A. Sự dịch chuyển vốn kinh doanh dài hạn giữa các quốc gia nhằm thu được lợi ích lâu dài từ phía tiếp nhận đầu tư
- B. Đem lại lợi ích kinh tế, xã hội cho nước tiếp nhận đầu tư
- C. Sự dịch chuyển vốn kinh doanh ngắn hạn giữa các quốc gia nhằm thu được lợi nhuận cao từ nước tiếp nhận đầu tư
- D. (1) và (2) là đáp án đúng ← đáp án trong đề

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Bản chất của FDI là sự dịch chuyển vốn kinh doanh dài hạn giữa các quốc gia nhằm thu lợi ích lâu dài. 'Đem lại lợi ích kinh tế, xã hội cho nước tiếp nhận đầu tư' là tác động của FDI chứ không phải bản chất, nên lựa chọn chỉ nêu ý thứ nhất chặt chẽ hơn lựa chọn gộp hai ý. Tuy vậy giáo trình của trường có thể gộp cả hai. Phụ thuộc giáo trình.
- **Người phản biện:** Lựa chọn 1 đúng chắc chắn (dịch chuyển vốn kinh doanh dài hạn, lợi ích lâu dài), lựa chọn 3 sai (ngắn hạn). Vấn đề chỉ là ý 2 'đem lại lợi ích kinh tế, xã hội cho nước tiếp nhận' có được giáo trình xếp vào bản chất hay không. Các định nghĩa tìm được (UNCTAD qua luatminhkhue, các bài nghiên cứu) chỉ nêu ý dịch chuyển vốn dài hạn và quyền kiểm soát, không nêu ý 2, nhưng cũng không tìm thấy đề gốc hay giáo trình Học viện Tài chính để bác đáp án D. Vì đề có sẵn lựa chọn gộp '(1) và (2)' và ý 2 không sai về nội dung, đáp án D là cách chọn theo kiểu ra đề thông thường. Phụ thuộc giáo trình, không kết luận được.
- **Đáp án đề xuất:** D
- **Nguồn:** https://luatminhkhue.vn/dau-tu-truc-tiep-nuoc-ngoai-la-gi-dac-diem-cach-phan-loai-fdi.aspx

### Tài chính quốc tế, câu 283

**Trong đầu tư trực tiếp nước ngoài của công ty Bảo hiểm, lợi nhuận mà công ty bảo hiểm thu được mang tính chất:**

- A. Kết quả hoạt động sản xuất kinh doanh bảo hiểm đầu tư trực tiếp
- B. Lợi tức vốn đầu tư thuần túy
- C. Không có đáp án đúng
- D. Cả A và B đều đúng ← đáp án trong đề

- **Loại:** Đáp án sai
- **Người rà soát:** Trong đầu tư trực tiếp, công ty bảo hiểm tham gia quản lý, nên lợi nhuận là kết quả hoạt động kinh doanh bảo hiểm ở nước ngoài. "Lợi tức vốn đầu tư thuần túy" là đặc trưng của đầu tư gián tiếp (mua cổ phiếu, trái phiếu). Hai tính chất này loại trừ nhau, nên "cả hai đều đúng" không hợp lý. Chưa tìm được nguyên văn giáo trình trên web để đối chiếu. Ngoài ra lựa chọn "Cả A và B" nhắc chữ cái, sẽ sai nghĩa khi web xáo thứ tự.
- **Người phản biện:** Không bảo vệ được đáp án D bằng nguồn nào: tìm web không ra nguyên văn giáo trình. Về logic, lợi nhuận từ đầu tư trực tiếp là kết quả kinh doanh, còn "lợi tức vốn đầu tư thuần túy" là đặc trưng của đầu tư gián tiếp, nên hai ý khó cùng đúng. Nghiêng về A nhưng chưa đối chiếu được giáo trình nên không kết luận chắc.
- **Đáp án đề xuất:** A

### Tài chính quốc tế, câu 195

**Tài trợ quốc tế của Chính phủ bao gồm các khoản:**

- A. Viện trợ ODA; Viện trợ quân sự, cứu trợ nhân đạo ← đáp án trong đề
- B. Vay thương mại, vay ưu đãi quốc tế & viện trợ không hoàn lại
- C. Vay thương mại; viện trợ quân sự, cứu trợ nhân đạo
- D. Vay ưu đãi Quốc tế; cứu trợ nhân đạo

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Nhiều giáo trình chia tài trợ quốc tế của Chính phủ thành vay thương mại, vay ưu đãi và viện trợ không hoàn lại (lựa chọn thứ hai); cách chia khác là viện trợ quân sự, viện trợ kinh tế (ODA), cứu trợ nhân đạo (đáp án trong đề). Cả hai cùng hợp lý tùy tiêu chí, đề không nêu tiêu chí phân loại. Tìm web không ra nguyên văn giáo trình để xác nhận. Phụ thuộc giáo trình của trường.
- **Người phản biện:** Đề không nêu tiêu chí phân loại. Chia theo mục đích thì ra viện trợ quân sự, viện trợ kinh tế (ODA), cứu trợ nhân đạo (đáp án A); chia theo tính chất hoàn trả thì ra vay thương mại, vay ưu đãi, viện trợ không hoàn lại (B). Tìm web không ra nguyên văn giáo trình nên không xác nhận được bên nào.
- **Đáp án đề xuất:** phụ thuộc giáo trình (A hoặc B)

### Tài chính quốc tế, câu 275

**Xét về khía cạnh hợp đồng/phương thức, tái bảo hiểm gồm:**

- A. 2 loại ← đáp án trong đề
- B. 3 loại
- C. 1 loại
- D. 4 loại

- **Loại:** Nhiều hơn một đáp án đúng, hoặc không có
- **Người rà soát:** Nhiều tài liệu chia tái bảo hiểm theo phương thức hợp đồng thành 3 loại: tạm thời (tùy ý lựa chọn), cố định (bắt buộc), và lựa chọn - bắt buộc. Đáp án 2 loại chỉ đúng nếu giáo trình của trường chỉ nêu cố định và tự nguyện (TC-276 có lựa chọn gợi ý cách chia này). Phụ thuộc giáo trình.
- **Người phản biện:** Nhiều tài liệu chia 3 loại (tạm thời, cố định, lựa chọn - bắt buộc), nhưng lựa chọn nhiễu "cố định và tự nguyện" ở TC-276 cho thấy giáo trình của trường có thể chỉ chia 2 loại. Không tìm được nguyên văn giáo trình nên giữ đáp án trong đề, chưa kết luận được.
- **Đáp án đề xuất:** A
- **Nguồn:** https://msb.com.vn/en/w/tai-bao-hiem-la-gi

## Bị bác

- **Tài chính quốc tế, câu 37** (nhiều hơn một đáp án đúng, hoặc không có): Đề hỏi yếu tố 'không có liên quan' đến rủi ro, không hỏi yếu tố nào 'không phải là rủi ro'. Xuất khẩu là giao dịch quốc tế, kim ngạch tăng kéo theo khoản phải thu ngoại tệ, tức gắn trực tiếp với rủi ro tỷ giá và rủi ro thanh toán; còn phát triển nông nghiệp, nông thôn là mục tiêu thuần nội địa. Chỉ C thỏa đề, và chính người rà soát cũng thừa nhận C hợp lý nhất. Tìm web không thấy nguyên văn câu hỏi hay giáo trình nào để đối chiếu, nên kết luận dựa trên lập luận.
- **Tài chính quốc tế, câu 38** (nhiều hơn một đáp án đúng, hoặc không có): A và D hiển nhiên liên quan. B cũng liên quan: kinh tế thị trường là điều kiện để mở cửa, hội nhập, và 'nhiều thành phần' bao gồm cả khu vực có vốn đầu tư nước ngoài, tức gắn với dòng vốn quốc tế. C (nâng cao đời sống người lao động) là mục tiêu xã hội nội địa, xa tài chính quốc tế nhất nên là đáp án duy nhất hợp lý. B kém chắc hơn A và D nhưng chưa đủ để coi là đáp án đúng thứ hai. Tìm web không thấy nguyên văn câu hỏi hay giáo trình nào để đối chiếu, nên kết luận dựa trên lập luận.
- **Tài chính quốc tế, câu 2** (nhiều hơn một đáp án đúng, hoặc không có): Câu hỏi dùng đúng thuật ngữ 'cơ sở khách quan'; phân công lao động quốc tế là nền tảng sâu xa làm nảy sinh các quan hệ kinh tế quốc tế rồi đến TCQT, còn 'sự phát triển các quan hệ kinh tế, chính trị, đối ngoại' được chính bộ đề xếp là 'điều kiện tiền đề' (TC-3). TC-14 cũng khẳng định phân công lao động quốc tế là cơ sở của hợp tác kinh tế và TCQT. Đáp án A nhất quán trong đề và là lựa chọn hợp lý nhất; người rà soát cũng thừa nhận điều này. Chưa đối chiếu được nguyên văn giáo trình.
- **Tài chính quốc tế, câu 11** (nhiều hơn một đáp án đúng, hoặc không có): Giá cả và sức mua nội tệ ổn định là trạng thái không có biến động nên không gắn với rủi ro, trong khi tăng kim ngạch xuất khẩu làm tăng khoản phải thu ngoại tệ và mức phơi nhiễm rủi ro tỷ giá, thanh toán. Câu song sinh trên VietJack (bộ 550+ câu TCQT) cũng xếp 'Tăng kim ngạch xuất khẩu hàng hóa sang các nước' vào nhóm có liên quan đến rủi ro, đáp án ở đó là một lựa chọn thuần nội địa khác. Vậy đáp án C là lựa chọn hợp lý nhất và khớp với cách ra đề của ngân hàng câu hỏi.
- **Tài chính quốc tế, câu 223** (nhiều hơn một đáp án đúng, hoặc không có): D đúng về mặt dữ kiện (liên minh thuế quan có tự do hóa thương mại nội khối), nhưng đó là nội dung kế thừa từ khu vực mậu dịch tự do; chính ngân hàng đề đã dùng ý này làm đáp án cho TC-226 (khu vực mậu dịch tự do) và dùng biểu thuế quan chung làm dấu hiệu của liên minh thuế quan ở TC-225. Không có lựa chọn gộp, nên C là đáp án duy nhất tốt nhất và nhất quán với cả bộ đề. Lời đề nên sửa thành "nội dung đặc trưng", nhưng đáp án không cần đổi. Chưa tìm được nguyên văn giáo trình.
- **Định giá doanh nghiệp, câu 83** (đề có vấn đề): Tính lại: FCFE = LNR + khấu hao - Capex - tăng VLĐ - trả nợ gốc = 20 + 10 - 5 - 5 - 5 = 15 tỉ, khớp đáp án C. Đề cho thẳng thu nhập ròng 20 tỉ nên không cần suy từ tỉ suất. Dữ kiện 'LNR/DTT 10%' đúng là lệch với 20/120 = 16,7%, nhưng đó là dữ kiện thừa: nếu dùng 12 tỉ thì ra 7 tỉ, không có trong lựa chọn, nên chỉ có một cách hiểu ra đáp án. Đáp án giữ nguyên; chỉ nên sửa hoặc bỏ con số 10% cho sạch đề.
- **Định giá doanh nghiệp, câu 104** (đề có vấn đề): Tính lại: P/E = 120.000/4.500 = 26,67; trung bình ngành = (30,2 + 17,3 + 26,5)/3 = 24,67. 26,67 > 24,67 nên cổ phiếu đắt hơn ngành, đáp án A đúng. Hai lựa chọn ghi 24,6 gán nhầm P/E ngành cho công ty, lựa chọn còn lại ghi 26 nhưng kết luận rẻ hơn, nên không có lựa chọn nào cạnh tranh. Việc ghi 26 và 24,6 thay vì 26,67 và 24,67 chỉ là cắt số, không làm đổi đáp án; lời giải cũng đã ghi rõ 'lấy 26' và 'lấy 24,6'.
- **Định giá doanh nghiệp, câu 105** (lời giải có vấn đề): Tính lại: 10.000 × 24,67 = 246.667 tỉ; với P/E cắt còn 24,6 thì ra đúng 246.000 tỉ. Các lựa chọn khác là 260.000 (dùng P/E 26 của chính công ty), 264.000 và 230.000, đều cách xa, nên B là đáp án duy nhất hợp lý. Chênh 667 tỉ (khoảng 0,27%) do cắt số, nhất quán với câu DG-104 đi kèm (24,6). Đáp án và lời giải dùng được; nếu sửa thì chỉ cần ghi rõ lấy P/E bình quân 24,6.
- **Tài chính quốc tế, câu 143** (đề có vấn đề): Ba lựa chọn còn lại sai rõ: đa dạng hóa cổ đông không phải động cơ FDI, thị trường lao động hoàn hảo thì không tạo lợi thế, đầu tư ngắn hạn trái bản chất dài hạn của FDI. Lựa chọn A là duy nhất gắn với lý thuyết chu kỳ sống sản phẩm. Chữ 'rút ngắn' có thể hiểu hợp lý là: chu kỳ sống sản phẩm bị rút ngắn ở trong nước là nhân tố thúc đẩy doanh nghiệp đầu tư ra nước ngoài để kéo dài tuổi thọ sản phẩm (cách hiểu này là suy luận của tôi, chưa đối chiếu được giáo trình). VietJack chép câu này với đúng chữ 'Rút ngắn chu kỳ sống của sản phẩm' ở lựa chọn A nên không phải lỗi chép của bộ đề này; lời giải trên trang không đọc được. Người rà soát cũng đề xuất A, đáp án không đổi.
- **Tài chính quốc tế, câu 169** (nhiều hơn một đáp án đúng, hoặc không có): Đề hỏi mục đích CHỦ YẾU của FDI nói chung. Kéo dài tuổi thọ sản phẩm, vượt hàng rào bảo hộ, khai thác nguyên liệu tại chỗ là mục đích của từng loại hình riêng (định hướng thị trường, định hướng nguyên liệu) và suy cho cùng đều phục vụ việc hạ chi phí, tăng sức cạnh tranh và lợi nhuận; lựa chọn 'giảm chi phí sản xuất và tăng sức cạnh tranh quốc tế của sản phẩm' là lựa chọn bao quát nhất. Chữ 'quốc tế' được thêm so với câu TC-154 cho thấy đây là câu riêng chứ không phải chép thiếu. Người rà soát cũng đề xuất B với độ tin cậy thấp; không có căn cứ đổi đáp án. Không tìm thấy đề gốc kèm đáp án trên web để đối chiếu.
- **Tài chính quốc tế, câu 272** (nhiều hơn một đáp án đúng, hoặc không có): Cả ba lựa chọn đều là nội dung của bảo hiểm hàng không (thân máy bay, trách nhiệm với hành khách, với người thứ ba, hãng hàng không), nên "Tất cả đều đúng" là đáp án đề muốn và hợp lý nhất. Trách nhiệm với người thứ ba ở đây đọc trong ngữ cảnh hàng không, không phải trách nhiệm dân sự chủ tàu. Câu chữ chưa chặt nhưng đáp án không sai.
- **Tài chính quốc tế, câu 212** (nhiều hơn một đáp án đúng, hoặc không có): Theo cách diễn đạt quen thuộc của giáo trình, nhà tài trợ ODA không trực tiếp điều hành dự án mà chỉ tham gia gián tiếp, nên "trực tiếp điều hành" là nhận định sai rõ nhất, khớp đáp án B. Các lựa chọn còn lại chỉ thiếu chặt chứ không trái giáo trình. Mâu thuẫn nếu có nằm ở TC-194 (đáp án ghi "có thể điều hành trực tiếp"), nên rà lại câu đó. Chưa tìm được nguyên văn giáo trình trên web.
