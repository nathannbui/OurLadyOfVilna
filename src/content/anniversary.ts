// Parish staff confirmed photo consent for all twelve images on December 16, 2026.
const captions = [
  [3713, 'Dancers in colorful áo dài raise their hands during the celebration.', 'Các em trong tà áo dài nhiều màu cùng giơ tay trong điệu múa mừng lễ.'],
  [3681, 'A priest raises a framed document beside the bishop.', 'Một linh mục giơ cao văn bản đóng khung bên cạnh Đức Giám mục.'],
  [3745, 'A white lion dances among the guests at the reception.', 'Lân trắng múa giữa các bàn tiệc trong buổi liên hoan.'],
  [3663, 'Parishioners stand in the pews beneath the stained glass windows.', 'Cộng đoàn đứng trong các hàng ghế dưới những ô cửa kính màu.'],
  [3674, 'The bishop bows before the crucifix.', 'Đức Giám mục cúi mình trước Thánh giá.'],
  [3676, 'The bishop prepares incense near the flowers at the foot of the altar.', 'Đức Giám mục chuẩn bị hương bên những đóa hoa dưới chân bàn thờ.'],
  [3687, 'A reader leads the prayers at the lectern.', 'Một giáo dân đọc lời nguyện tại giảng đài.'],
  [3690, 'Parishioners carry gifts up the center aisle.', 'Giáo dân tiến lên dâng lễ vật theo lối đi giữa nhà thờ.'],
  [3727, 'Dancers form a circle with red and gold fans.', 'Các em xếp thành vòng tròn với những chiếc quạt đỏ và vàng.'],
  [3773, 'A bishop greets guests at a banquet table.', 'Đức Giám mục chào hỏi quan khách tại bàn tiệc.'],
  [3783, 'The bishop smiles as guests take photos at the reception.', 'Đức Giám mục mỉm cười khi các vị khách chụp hình trong buổi liên hoan.'],
  [3788, 'Young singers gather at the microphone beneath the anniversary banner.', 'Các em cùng hát trước biểu ngữ mừng kỷ niệm 40 năm.'],
] as const;

export const anniversaryPhotos = captions.map(([id, en, vi]) => ({
  id, src: `/images/anniversary-2017/${id}.webp`, width: 1000, height: 667, alt: { en, vi },
}));

// The parish's 100th anniversary, October 2025. Used with permission; Nathan confirmed the parish's photo
// consent covers the children shown (December 16, 2026). No one is named.
const centennialCaptions = [
  [5992, 'Parishioners in áo dài stand before the bishop at the altar.', 'Giáo dân trong tà áo dài đứng trước Đức Giám mục tại bàn thờ.'],
  [5991, 'Priests celebrate the anniversary Mass at the altar.', 'Các linh mục cử hành Thánh lễ mừng kỷ niệm tại bàn thờ.'],
  [5988, 'The choir sings from the anniversary booklet.', 'Ca đoàn hát theo cuốn sách lễ mừng kỷ niệm.'],
  [5989, 'Parishioners and guests applaud in the church.', 'Giáo dân và quan khách vỗ tay trong nhà thờ.'],
  [5987, 'The bishop stands before the anniversary cake on stage.', 'Đức Giám mục đứng trước chiếc bánh mừng kỷ niệm trên sân khấu.'],
  [5986, 'A guest gives thanks on stage beneath the 100th anniversary banner.', 'Một vị khách phát biểu lời tạ ơn dưới biểu ngữ mừng 100 năm.'],
  [5985, 'Children perform a parasol dance on stage.', 'Các em múa dù trên sân khấu.'],
  [5993, 'Girls dance with flowers outside the church.', 'Các em gái múa với hoa bên ngoài nhà thờ.'],
  [5994, 'A boy greets a lion dancer outside the church.', 'Một em trai chào đón chú lân bên ngoài nhà thờ.'],
  [5995, 'Three lion dancers perform outside the church.', 'Ba chú lân biểu diễn bên ngoài nhà thờ.'],
] as const;

export const centennialPhotos = centennialCaptions.map(([id, en, vi]) => ({
  id, src: `/images/anniversary-2025/${id}.webp`, width: 1000, height: 667, alt: { en, vi },
}));
