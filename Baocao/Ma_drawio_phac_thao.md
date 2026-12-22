# Mã draw.io của các bản phác thảo website ChangSpaBeauTy

Tệp này chứa mã nguồn dạng XML của mười bản vẽ trong báo cáo, gồm sơ đồ cấu trúc và bản phác thảo bố cục của chín trang HTML. Tất cả được vẽ đen trắng, không dùng màu.

Cách dùng: mở trang app.diagrams.net, chọn Extras rồi Edit Diagram, xóa nội dung cũ, dán đoạn XML của trang cần xem và bấm OK. Cũng có thể lưu đoạn XML thành tệp có đuôi .drawio rồi mở trực tiếp. Tệp ChangSpaBeauTy.drawio nộp kèm gộp sẵn cả mười bản vẽ, mỗi bản vẽ là một thẻ riêng.

## 1. Sơ đồ cấu trúc website

Nguồn: Toàn bộ chín trang và quan hệ liên kết giữa các trang.

```xml
<mxfile>
  <diagram name="sitemap" id="sitemap">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="280" y="0" width="200" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="100" width="140" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Chi tiết sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="190" width="140" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="155" y="100" width="140" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="310" y="100" width="140" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Trang người dùng, cần đăng nhập" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="465" y="100" width="150" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Khu quản trị, cần đăng nhập quản trị" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="630" y="100" width="170" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Quản lý sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="190" width="140" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Quản lý đơn hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="254" width="140" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Quản lý tin nhắn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="318" width="140" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="e0" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n0" target="n1">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e1" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n1" target="n2">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e2" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n0" target="n3">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e3" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n0" target="n4">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e4" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n0" target="n5">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e5" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n0" target="n6">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="e6" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0.5;exitY=1;entryX=0.5;entryY=0;" edge="1" parent="1" source="n6" target="n7">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="m8" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0;exitY=0.5;entryX=0;entryY=0.5;" edge="1" parent="1" source="n7" target="n8">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
        <mxCell id="m9" style="edgeStyle=orthogonalEdgeStyle;rounded=0;endArrow=none;strokeColor=#000000;exitX=0;exitY=0.5;entryX=0;entryY=0.5;" edge="1" parent="1" source="n7" target="n9">
          <mxGeometry relative="1" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 2. Trang chủ

Nguồn: index.html

```xml
<mxfile>
  <diagram name="index" id="index">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Sản phẩm, Cam kết, Đăng nhập, Đăng ký, Tìm kiếm, Sáng Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="140" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Tất cả" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="174" width="140" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Dưỡng da mặt" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="216" width="140" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Trang điểm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="258" width="140" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Chăm sóc cơ thể" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="300" width="140" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Sản phẩm nổi bật và hướng dẫn lật thẻ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="148" y="136" width="504" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Phổ biến" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="148" y="184" width="120" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Bán chạy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="276" y="184" width="120" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Giá thấp" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="184" width="120" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Giá cao" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="532" y="184" width="120" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="148" y="222" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="319" y="222" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="490" y="222" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="148" y="340" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="319" y="340" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Thẻ: ảnh, tên, giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="490" y="340" width="163" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Cam kết" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="136" width="140" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Giao hàng toàn quốc" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="174" width="140" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Hàng chính hãng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="222" width="140" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n26" value="Đổi trả 7 ngày" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="270" width="140" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n27" value="Thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="318" width="140" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n28" value="Chân trang: giới thiệu cửa hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="458" width="396" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n29" value="Chân trang: địa chỉ, điện thoại, email, giờ mở cửa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="458" width="396" height="60" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 3. Danh mục

Nguồn: danhmuc.html

```xml
<mxfile>
  <diagram name="danhmuc" id="danhmuc">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Nút Sáng, Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Đường dẫn: Trang chủ, nhóm đang chọn. Tiêu đề trang" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="800" height="44" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Danh mục sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="188" width="184" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Tất cả và số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="230" width="184" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Dưỡng da mặt và số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="272" width="184" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Trang điểm và số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="314" width="184" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Chăm sóc cơ thể và số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="356" width="184" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Ô tìm kiếm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="192" y="188" width="146" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Lọc theo giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="346" y="188" width="146" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Sắp xếp" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="500" y="188" width="146" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Lưới hoặc danh sách" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="654" y="188" width="146" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Số sản phẩm tìm thấy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="192" y="230" width="608" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="192" y="264" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="397" y="264" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="602" y="264" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="192" y="392" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="397" y="392" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Ảnh, tên, đánh giá, giá, nút Chi tiết và Thêm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="602" y="392" width="197" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Phân trang" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="192" y="520" width="608" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Chân trang: bản quyền ChangSpaBeauTy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="558" width="800" height="34" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 4. Chi tiết sản phẩm

Nguồn: chitiet.html

```xml
<mxfile>
  <diagram name="chitiet" id="chitiet">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Nút Sáng, Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Đường dẫn: Trang chủ, Danh mục, tên sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="800" height="28" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Ảnh sản phẩm và nhãn ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="172" width="396" height="260" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Nhóm hàng và tên sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="172" width="396" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Số sao và số lượt bán" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="228" width="396" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Giá bán" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="270" width="396" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Quyền lợi mua hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="318" width="396" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Giảm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="386" width="127" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="539" y="386" width="127" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Tăng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="674" y="386" width="127" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Thêm vào giỏ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="424" width="194" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Mua ngay" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="424" width="194" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Mô tả" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="468" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Thành phần" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="202" y="468" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Hướng dẫn sử dụng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="468" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Đánh giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="468" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Nội dung thẻ đang chọn hoặc biểu mẫu đánh giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="508" width="800" height="90" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Sản phẩm liên quan" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="606" width="800" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="644" width="194" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="202" y="644" width="194" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n26" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="644" width="194" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n27" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="644" width="194" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n28" value="Chân trang: bản quyền ChangSpaBeauTy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="732" width="800" height="34" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 5. Giỏ hàng

Nguồn: giohang.html

```xml
<mxfile>
  <diagram name="giohang" id="giohang">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Nút Sáng, Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Tiêu đề Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="800" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="178" width="99" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Đơn giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="107" y="178" width="99" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Số lượng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="214" y="178" width="99" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Thành tiền" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="321" y="178" width="99" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="428" y="178" width="99" height="30" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Dòng sản phẩm trong giỏ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="216" width="528" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Dòng sản phẩm trong giỏ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="280" width="528" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Nút Xóa toàn bộ giỏ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="344" width="528" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Tóm tắt: số sản phẩm, phí vận chuyển, tổng cộng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="178" width="264" height="90" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Nút Đặt hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="276" width="264" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Ô Họ và tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="320" width="264" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Ô Số điện thoại" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="362" width="264" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Ô Địa chỉ nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="404" width="264" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Nút Xác nhận đặt hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="446" width="264" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Chân trang: bản quyền ChangSpaBeauTy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="490" width="800" height="34" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 6. Liên hệ và Ưu đãi

Nguồn: lien-he.html

```xml
<mxfile>
  <diagram name="lienhe" id="lienhe">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Sản phẩm, Cam kết, Đăng nhập, Đăng ký, Sáng Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Nút lùi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="65" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Trình chiếu quảng cáo: tiêu đề, mô tả, nút hành động, chấm chọn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="73" y="136" width="653" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Nút tới" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="734" y="136" width="65" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Mã ưu đãi dành cho bạn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="264" width="528" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Đồng hồ đếm ngược" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="536" y="264" width="264" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Thẻ mã ưu đãi và nút Lấy mã" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="308" width="261" height="76" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Thẻ mã ưu đãi và nút Lấy mã" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="269" y="308" width="261" height="76" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Thẻ mã ưu đãi và nút Lấy mã" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="538" y="308" width="261" height="76" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Mã của tôi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="392" width="800" height="50" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Sản phẩm ưu đãi và bán chạy" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="450" width="800" height="28" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="486" width="154" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="162" y="486" width="154" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="324" y="486" width="154" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="486" y="486" width="154" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="648" y="486" width="154" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Hợp tác quảng cáo: nhãn hàng, nhà sáng tạo, đại lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="574" width="594" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Gửi yêu cầu hợp tác" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="602" y="574" width="198" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Địa chỉ, điện thoại, email, giờ làm việc" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="636" width="396" height="100" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Bảng chính sách mua hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="744" width="396" height="110" as="geometry"/>
        </mxCell>
        <mxCell id="n26" value="Ô Họ và tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="636" width="396" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n27" value="Ô Điện thoại" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="676" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n28" value="Ô Email" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="676" width="194" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n29" value="Chọn chủ đề" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="716" width="396" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n30" value="Ô Nội dung và bộ đếm ký tự" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="756" width="396" height="66" as="geometry"/>
        </mxCell>
        <mxCell id="n31" value="Nút Gửi tin nhắn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="830" width="396" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n32" value="Câu hỏi thường gặp" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="870" width="800" height="28" as="geometry"/>
        </mxCell>
        <mxCell id="n33" value="Bốn câu hỏi mở và đóng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="906" width="800" height="80" as="geometry"/>
        </mxCell>
        <mxCell id="n34" value="Chân trang: giới thiệu cửa hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="994" width="396" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n35" value="Chân trang: địa chỉ, điện thoại, email, giờ mở cửa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="994" width="396" height="60" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 7. Trang người dùng

Nguồn: nguoi-dung.html

```xml
<mxfile>
  <diagram name="nguoidung" id="nguoidung">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Thanh thông báo: miễn phí vận chuyển, thanh toán khi nhận hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="800" height="26" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Tên thương hiệu ChangSpaBeauTy và khẩu hiệu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="34" width="800" height="54" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="145" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Giỏ hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="290" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Liên hệ và Ưu đãi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="435" y="96" width="137" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Sản phẩm, Đăng nhập hoặc tài khoản, Sáng Tối" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="580" y="96" width="219" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Ảnh đại diện, tên, email" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="136" width="198" height="90" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Hồ sơ cá nhân" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="234" width="198" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Đổi mật khẩu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="276" width="198" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Liên hệ của tôi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="318" width="198" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Về trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="360" width="198" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Đăng xuất" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="402" width="198" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Lời chào theo tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="136" width="594" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Ngày tham gia" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="180" width="193" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Liên hệ đã gửi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="407" y="180" width="193" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Mức hoàn thiện hồ sơ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="608" y="180" width="193" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Họ và tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="248" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Email chỉ đọc" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="507" y="248" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Số điện thoại" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="290" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Ngày sinh" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="507" y="290" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Giới tính" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="332" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Địa chỉ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="507" y="332" width="293" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Nút Lưu thay đổi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="374" width="594" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Vùng xóa tài khoản" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="206" y="416" width="594" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Chân trang: giới thiệu cửa hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="480" width="396" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n26" value="Chân trang: địa chỉ, điện thoại, email, giờ mở cửa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="480" width="396" height="60" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 8. Quản lý sản phẩm

Nguồn: dashboard.html

```xml
<mxfile>
  <diagram name="dashboard" id="dashboard">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="ChangSpaBeauTy, Trang quản trị" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="158" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="68" width="158" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Đơn hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="112" width="158" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Tin nhắn liên hệ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="156" width="158" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Trang chủ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="200" width="158" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Đăng xuất" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="244" width="158" height="36" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Phần trống của thanh bên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="288" width="158" height="260" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Quản lý sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="0" width="470" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Thêm sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="644" y="0" width="156" height="40" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Trạng thái và nút Chọn thư mục ảnh" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="48" width="634" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Tổng sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="90" width="152" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="326" y="90" width="152" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Tổng lượt bán" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="486" y="90" width="152" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Đánh giá trung bình" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="646" y="90" width="152" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Tìm theo tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="158" width="470" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Lọc danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="644" y="158" width="156" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Ảnh" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Tên" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="246" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Danh mục" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="326" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="406" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Đã bán" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="486" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Đánh giá" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="566" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Nhãn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="646" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Thao tác" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="726" y="200" width="72" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Dòng sản phẩm, nút Sửa và Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="240" width="634" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n25" value="Dòng sản phẩm, nút Sửa và Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="296" width="634" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n26" value="Dòng sản phẩm, nút Sửa và Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="166" y="352" width="634" height="48" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 9. Quản lý đơn hàng

Nguồn: quan-ly-don-hang.html

```xml
<mxfile>
  <diagram name="donhang" id="donhang">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Quản lý đơn hàng và chú thích" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="475" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Sản phẩm" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="483" y="0" width="100" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Tin nhắn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="591" y="0" width="100" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Đăng xuất" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="699" y="0" width="100" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Tổng đơn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Chờ xác nhận" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="202" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Đang giao" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Doanh thu" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Tìm mã đơn, họ tên, email, điện thoại" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="132" width="470" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Lọc trạng thái" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="478" y="132" width="157" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Xóa bộ lọc" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="643" y="132" width="157" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Mã đơn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Khách hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="135" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Tổng tiền" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="270" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Thời gian" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="405" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Trạng thái" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="540" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Thao tác" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="675" y="174" width="127" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Dòng đơn hàng và nút Xem, xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="214" width="800" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Dòng đơn hàng và nút Xem, xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="270" width="800" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Hộp thoại: thông tin khách, sản phẩm, tổng tiền, trạng thái" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="326" width="800" height="120" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="454" width="261" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Đóng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="269" y="454" width="261" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Lưu thay đổi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="538" y="454" width="261" height="34" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

## 10. Quản lý tin nhắn

Nguồn: quan-ly-tin-nhan.html

```xml
<mxfile>
  <diagram name="tinnhan" id="tinnhan">
    <mxGraphModel>
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <mxCell id="n0" value="Quản lý tin nhắn và chú thích" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="0" width="475" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n1" value="Trang liên hệ" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="483" y="0" width="73" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n2" value="Dashboard" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="564" y="0" width="73" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n3" value="Đơn hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="645" y="0" width="73" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n4" value="Đăng xuất" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="726" y="0" width="73" height="56" as="geometry"/>
        </mxCell>
        <mxCell id="n5" value="Tổng tin nhắn" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n6" value="Chưa xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="202" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n7" value="Đang xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="404" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n8" value="Đã xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="606" y="64" width="194" height="60" as="geometry"/>
        </mxCell>
        <mxCell id="n9" value="Tìm họ tên, email, điện thoại, đơn vị" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="132" width="329" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n10" value="Trạng thái" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="337" y="132" width="110" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n11" value="Chủ đề" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="455" y="132" width="110" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n12" value="Xóa bộ lọc" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="573" y="132" width="110" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n13" value="Xuất tệp" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="691" y="132" width="110" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n14" value="Khách hàng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="174" width="154" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n15" value="Chủ đề" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="162" y="174" width="154" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n16" value="Thời gian" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="324" y="174" width="154" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n17" value="Trạng thái" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="486" y="174" width="154" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n18" value="Thao tác" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="648" y="174" width="154" height="32" as="geometry"/>
        </mxCell>
        <mxCell id="n19" value="Dòng tin nhắn và nút Xem, xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="214" width="800" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n20" value="Dòng tin nhắn và nút Xem, xử lý" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="270" width="800" height="48" as="geometry"/>
        </mxCell>
        <mxCell id="n21" value="Hộp thoại: thông tin người gửi, nội dung, trạng thái, ghi chú" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="326" width="800" height="130" as="geometry"/>
        </mxCell>
        <mxCell id="n22" value="Xóa" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="0" y="464" width="261" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n23" value="Đóng" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="269" y="464" width="261" height="34" as="geometry"/>
        </mxCell>
        <mxCell id="n24" value="Lưu thay đổi" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#000000;fontColor=#000000;fontFamily=Times New Roman;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="538" y="464" width="261" height="34" as="geometry"/>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

