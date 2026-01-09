const { pinyin } = pinyinPro;

const dictionary = {
    // CHỦ ĐỀ 1: DU LỊCH (TRAVEL) - 200 TỪ
    travel: [
        {h: "护照", v: "Hộ chiếu"}, {h: "签证", p:"qiānzhèng", v: "Thị thực"}, {h: "机票", v: "Vé máy bay"}, {h: "登机牌", v: "Thẻ lên máy bay"}, {h: "行李", v: "Hành lý"},
        {h: "海关", v: "Hải quan"}, {h: "航站楼", v: "Nhà ga sân bay"}, {h: "换钱", v: "Đổi tiền"}, {h: "地图", v: "Bản đồ"}, {h: "导游", v: "Hướng dẫn viên"},
        {h: "酒店", v: "Khách sạn"}, {h: "预订", v: "Đặt phòng"}, {h: "前台", v: "Quầy lễ tân"}, {h: "单人房", v: "Phòng đơn"}, {h: "双人房", v: "Phòng đôi"},
        {h: "大厅", v: "Đại sảnh"}, {h: "电梯", v: "Thang máy"}, {h: "钥匙", v: "Chìa khóa"}, {h: "门卡", v: "Thẻ từ"}, {h: "押金", v: "Tiền đặt cọc"},
        {h: "景点", v: "Địa điểm tham quan"}, {h: "门票", v: "Vé vào cửa"}, {h: "拍照", v: "Chụp ảnh"}, {h: "故宫", v: "Cố Cung"}, {h: "长城", v: "Vạn Lý Trường Thành"},
        {h: "地铁", v: "Tàu điện ngầm"}, {h: "公交车", v: "Xe buýt"}, {h: "出租车", v: "Xe taxi"}, {h: "火车站", v: "Ga tàu hỏa"}, {h: "走路", v: "Đi bộ"},
        {h: "左转", v: "Rẽ trái"}, {h: "右转", v: "Rẽ phải"}, {h: "一直走", v: "Đi thẳng"}, {h: "过马路", v: "Băng qua đường"}, {h: "红绿灯", v: "Đèn giao thông"},
        {h: "药店", v: "Hiệu thuốc"}, {h: "医院", v: "Bệnh viện"}, {h: "大使馆", v: "Đại sứ quán"}, {h: "报警", v: "Báo cảnh sát"}, {h: "救护车", v: "Xe cấp cứu"},
        // ... (Hãy tiếp tục thêm các từ vựng về du lịch như: 纪念品-Quà lưu niệm, 游船-Thuyền du lịch, 免费-Miễn phí...)
    ],

    // CHỦ ĐỀ 2: ĐỜI SỐNG HẰNG NGÀY (LIFE) - 200 TỪ
    life: [
        {h: "起床", v: "Thức dậy"}, {h: "刷牙", v: "Đánh răng"}, {h: "洗脸", v: "Rửa mặt"}, {h: "洗澡", v: "Tắm"}, {h: "穿衣服", v: "Mặc quần áo"},
        {h: "上班", v: "Đi làm"}, {h: "下班", v: "Tan làm"}, {h: "开会", v: "Họp"}, {h: "工作", v: "Làm việc"}, {h: "电脑", v: "Máy tính"},
        {h: "手机", v: "Điện thoại"}, {h: "充电器", v: "Sạc pin"}, {h: "发消息", v: "Gửi tin nhắn"}, {h: "打电话", v: "Gọi điện"}, {h: "耳机", v: "Tai nghe"},
        {h: "超市", v: "Siêu thị"}, {h: "买东西", v: "Mua sắm"}, {h: "付钱", v: "Trả tiền"}, {h: "打折", v: "Giảm giá"}, {h: "袋子", v: "Cái túi"},
        {h: "休息", v: "Nghỉ ngơi"}, {h: "看电视", v: "Xem tivi"}, {h: "睡觉", v: "Đi ngủ"}, {h: "做梦", v: "Nằm mơ"}, {h: "打扫", v: "Dọn dẹp"},
        {h: "银行", v: "Ngân hàng"}, {h: "取钱", v: "Rút tiền"}, {h: "邮局", v: "Bưu điện"}, {h: "理发", v: "Cắt tóc"}, {h: "跑步", v: "Chạy bộ"},
        {h: "累", v: "Mệt"}, {h: "开心", v: "Vui vẻ"}, {h: "难过", v: "Buồn bã"}, {h: "生气", v: "Tức giận"}, {h: "着急", v: "Lo lắng"},
        {h: "太阳", v: "Mặt trời"}, {h: "下雨", v: "Trời mưa"}, {h: "刮风", v: "Gió thổi"}, {h: "天气", v: "Thời tiết"}, {h: "舒服", v: "Dễ chịu"},
        // ... (Hãy tiếp tục thêm các từ: 朋友-Bạn bè, 邻居-Hàng xóm, 垃圾-Rác, 钥匙-Chìa khóa...)
    ],

    // CHỦ ĐỀ 3: NẤU ĂN (COOKING) - 200 TỪ
    cooking: [
        {h: "厨房", v: "Nhà bếp"}, {h: "做饭", v: "Nấu cơm"}, {h: "切菜", v: "Thái rau"}, {h: "洗菜", v: "Rửa rau"}, {h: "点火", v: "Bật bếp"},
        {h: "炒", v: "Xào"}, {h: "煮", v: "Luộc/Nấu"}, {h: "炸", v: "Chiên/Rán"}, {h: "烤", v: "Nướng"}, {h: "蒸", v: "Hấp"},
        {h: "盐", v: "Muối"}, {h: "糖", v: "Đường"}, {h: "酱油", v: "Nước tương"}, {h: "醋", v: "Giấm"}, {h: "油", v: "Dầu ăn"},
        {h: "辣椒", v: "Ớt"}, {h: "大蒜", v: "Tỏi"}, {h: "生姜", v: "Gừng"}, {h: "葱", v: "Hành"}, {h: "味精", v: "Mì chính"},
        {h: "锅", v: "Cái xoong/nồi"}, {h: "炒锅", v: "Chảo xào"}, {h: "刀", v: "Dao"}, {h: "砧板", v: "Cái thớt"}, {h: "碗", v: "Cái bát"},
        {h: "盘子", v: "Cái đĩa"}, {h: "筷子", v: "Đôi đũa"}, {h: "勺子", v: "Cái thìa"}, {h: "叉子", v: "Cái dĩa"}, {h: "杯子", v: "Cái cốc"},
        {h: "牛肉", v: "Thịt bò"}, {h: "猪肉", v: "Thịt lợn"}, {h: "鸡肉", v: "Thịt gà"}, {h: "鸡蛋", v: "Trứng gà"}, {h: "海鲜", v: "Hải sản"},
        {h: "面条", v: "Mì"}, {h: "米饭", v: "Cơm"}, {h: "馒头", v: "Màn thầu"}, {h: "饺子", v: "Sủi cảo"}, {h: "包子", v: "Bánh bao"},
        {h: "酸", v: "Chua"}, {h: "甜", v: "Ngọt"}, {h: "苦", v: "Đắng"}, {h: "辣", v: "Cay"}, {h: "咸", v: "Mặn"},
        // ... (Tiếp tục thêm: 围裙-Tạp dề, 洗碗机-Máy rửa bát, 冰箱-Tủ lạnh, 新鲜-Tươi mới...)
    ]
};