
export interface PromptItem {
  title: string;
  description: string;
  prompt: string;
}

export interface PromptSection {
  season: string;
  items: PromptItem[];
}

export type Language = 'en' | 'vi' | 'fr' | 'es' | 'de' | 'ja';

export const getTranslator = (lang: Language) => {
  const langData = translations[lang] || translations['vi'];
  return (key: string, ...args: any[]) => {
    // @ts-ignore
    const value = langData[key];
    if (value === undefined) {
        // Fallback for array data keys to prevent crashes in App.tsx
        if (key.endsWith('Data') || key.endsWith('Prompts')) return [];
        return key;
    }
    
    if (typeof value === 'string' && args.length > 0) {
      return value.replace(/{(\d+)}/g, (match, number) => {
        return typeof args[number] !== 'undefined' ? args[number] : match;
      });
    }
    return value;
  };
};

export const translations = {
  vi: {
    // Header
    loadApiKey: 'LẠP API KEY',
    setupShopInfo: 'Thiết lập thông tin Shop',
    setupShopInfoShort: 'Thông tin Shop',
    updateShopInfo: 'Cập nhật thông tin Shop',
    joinZaloGroup: 'Tham gia nhóm Zalo',
    contactAuthor: 'Liên hệ tác giả',
    logout: 'Đăng xuất & Xóa dữ liệu phiên',
    minimizeApp: 'Thu nhỏ ứng dụng',
    exitApp: 'Thoát ứng dụng',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    resetZoom: 'Reset Zoom',

    // App Tabs
    styleTab: 'TẠO DÁNG & QC',
    extractTab: 'TÁCH SẢN PHẨM',
    foldTab: 'GẤP ĐỒ',
    videoTab: 'VIDEO',
    creativeTab: 'PHÔNG NỀN & Xóa Watermark',

    // Tab Info
    styleTabTitle: 'TẠO DÁNG SẢN PHẨM & VIẾT QUẢNG CÁO',
    styleTabDescription: 'Trung tâm sáng tạo toàn diện: từ ảnh ma-nơ-canh chuyên nghiệp, cho AI mặc thử, đến tạo ảnh nghệ thuật và viết nội dung quảng cáo chỉ trong một nốt nhạc.',
    extractTabTitle: 'TÁCH SẢN PHẨM KHỎI NGƯỜI MẪU',
    extractTabDescription: 'Tải lên ảnh người mẫu đang mặc sản phẩm (ảnh feedback, ảnh chụp vội,...), AI sẽ tự động tách riêng sản phẩm ra nền trắng và tạo thêm mặt sau.',
    foldTabTitle: 'GẤP QUẦN ÁO',
    foldTabDescription: 'Tự động tạo ảnh sản phẩm được gấp gọn gàng, chuyên nghiệp. Hoàn hảo để đăng kèm trong bộ ảnh sản phẩm.',
    videoTabTitle: 'TẠO VIDEO SẢN PHẨM',
    videoTabDescription: 'Biến ảnh tĩnh thành các video ngắn đầy thu hút: video 360°, video sáng tạo theo kịch bản, hoặc video người mẫu trình diễn.',
    creativeTabTitle: 'SÁNG TẠO PHÔNG NỀN & LÀM SẠCH ẢNH',
    creativeTabDescription: 'Thay thế phông nền cho sản phẩm của bạn. Tải lên ảnh sản phẩm đã tách nền và để AI tạo ra bối cảnh hoàn hảo.',

    // App.tsx UI
    generating: 'AI đang sáng tạo, vui lòng đợi...',
    generateImages: 'Tạo Ảnh',
    regenerate: 'Tạo lại',

    // Style Tab >> Sub-modes
    ghostMannequinMode: 'Ma-nơ-canh Vô hình',
    modelMode: 'Người Mẫu',
    creativeMode: 'Ảnh Sáng tạo',
    adCopyMode: 'Viết QC',

    // Style Tab -> Ghost Mode
    ghostUploadTitle: '1. Tải lên ảnh sản phẩm',
    ghostUploadTip: 'Mẹo: Tải lên cả ảnh mặt trước và mặt sau để AI tạo bộ 4 góc nhìn chính xác nhất.',
    ghostOptionsTitle: '2. Chọn tùy chọn',
    ghostFormFactor: 'Phom dáng:',
    ghostAdult: 'Người lớn',
    ghostChild: 'Trẻ em',
    ghostAdvancedPrompt: 'Sử dụng Prompt Nâng Cao (Chất lượng 8K)',
    ghostUseMaterial: 'Tải ảnh chất liệu vải (dùng khi vải có hoa văn phức tạp)',
    ghostCustomizations: 'Tùy chỉnh thêm (nâng cao):',
    ghostCustomizationsPlaceholder: 'Ví dụ: làm cho áo phồng hơn, thêm hiệu ứng gió thổi',

    // Style Tab -> Model Mode
    modelSourceTitle: '1. Nguồn ảnh sản phẩm',
    modelSourceTip: 'Mẹo: Để có kết quả tốt nhất, hãy tạo ảnh "Ma-nơ-canh Vô hình" trước rồi dùng ảnh đó ở đây.',
    modelOptionsTitle: '2. Chọn người mẫu & tùy chỉnh',
    modelType: 'Loại người mẫu:',
    modelGender: 'Giới tính:',
    modelMale: 'Nam',
    modelFemale: 'Nữ',
    modelUseFace: 'Ghép mặt người mẫu (tùy chọn)',
    modelNewFace: 'Tạo khuôn mặt khác (Đẹp hơn, Tây hơn)',
    modelHoldProduct: 'Cho người mẫu cầm thêm sản phẩm (tùy chọn)',
    modelAutoFromProduct: 'Tự Tạo người mẫu theo sản phẩm', 
    modelAutoFromProductTip: 'AI sẽ phân tích phụ kiện để tự chọn trang phục & bối cảnh phù hợp',
    modelUseBackdrop: 'Chọn bối cảnh (nên dùng)',
    modelShowBackdropList: 'Hiện danh sách bối cảnh',
    modelHideBackdropList: 'Ẩn danh sách bối cảnh',
    modelSeasonalEvents: 'Theo Mùa & Sự Kiện',
    modelStudioAds: 'Studio & Quảng Cáo',
    modelCustomizations: 'Tùy chỉnh thêm (nếu không chọn bối cảnh):',
    modelRewritePrompt: 'Viết Lại hay hơn',
    modelRewriting: 'Đang viết...',
    modelCustomizationsPlaceholder: 'người mẫu trước phông nền kim loại màu bạc hoặc vàng đồng...',

    // Style Tab -> Creative Mode
    creativeUploadTitle: '1. Tải ảnh sản phẩm (tùy chọn)',
    creativeUploadTip: 'Nếu bạn chọn hoặc tải ảnh lên, AI sẽ biến đổi sản phẩm trong ảnh. Nếu không, AI sẽ tự tạo ảnh mới từ đầu.',
    creativeOptionsTitle: '2. Chọn ý tưởng sáng tạo',
    creativeProductName: 'Tên sản phẩm (để điền vào prompt):',
    creativeProductNamePlaceholder: 'Ví dụ: Áo Sơ Mi Lụa',
    creativeShowIdeas: 'Hiện danh sách ý tưởng',
    creativeHideIdeas: 'Ẩn danh sách ý tưởng',
    creativeGetIdea: 'Lấy ý tưởng',
    creativePrompt: 'Ý tưởng sáng tạo (có thể chỉnh sửa):',
    creativePromptPlaceholder: 'Chọn một ý tưởng ở trên hoặc tự viết yêu cầu của bạn...',

    // Style Tab -> Ad Copy Mode
    adCopyUploadTitle: '1. Chọn hoặc tải ảnh sản phẩm để AI phân tích',
    adCopyInfoTitle: '2. Nhập thông tin cần thiết',
    adCopyInfoPlaceholder: 'Ví dụ: 199K, phong cách hài hước',
    adCopyShopInfoTip: 'Mẹo: Thông tin shop chưa được thiết lập. Hãy thiết lập ở thanh công cụ để AI tự động chèn vào bài viết.',
    seasonSummer: 'Hàng Hè',
    seasonAutumn: 'Hàng Thu',
    seasonWinter: 'Hàng Đông',
    
    // Results Area
    results: 'Kết quả',
    resultsHere: 'Kết quả sẽ xuất hiện ở đây.',
    downloadAll: 'Tải về tất cả',
    view: 'Xem',
    download: 'Tải về',
    createVideo: 'Tạo Video',
    createWalkVideo: 'Tạo Video Dáng Đi',
    cleaning: 'Đang làm sạch...',
    restoreTooltip: 'Hoàn tác về ảnh gốc trước khi làm sạch',
    restore: 'Hoàn tác',
    autoCleanTooltip: 'Để AI tự động tìm và xóa các chi tiết thừa',
    autoClean: 'Tự động',
    manualCleanTooltip: 'Tự dùng bút tô vào vùng cần xóa',
    manualClean: 'Dùng bút',
    deleteThisImage: 'Xóa ảnh này',
    frontView: 'Mặt trước',
    backView: 'Mặt sau',
    topDownView: 'Gấp (nhìn từ trên)',
    perspectiveView: 'Gấp (phối cảnh)',
    
    // Extract Tab
    extractUploadTitle: '1. Tải lên ảnh người mẫu mặc sản phẩm',
    extractOptionsTitle: '2. Chọn loại sản phẩm cần tách',
    extractWholeSet: 'Tách cả bộ',
    extractShirtOnly: 'Chỉ tách áo',
    extractPantsOnly: 'Chỉ tách quần',
    extracting: 'Đang tách sản phẩm...',
    extractButton: 'Tách Sản Phẩm',

    // Fold Tab
    foldUploadTitle: '1. Tải lên ảnh sản phẩm (chưa gấp)',
    foldUploadTip: 'Mẹo: Để có kết quả tốt nhất, hãy dùng ảnh đã được tạo từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm".',
    folding: 'Đang gấp...',
    foldButton: 'Gấp Sản Phẩm',
    
    // Video Tab
    video360: 'Video 360°',
    videoCreative: 'Video Sáng Tạo',
    videoWalk: 'Dáng đi Người mẫu',
    videoSourceTitle: '1. Nguồn ảnh sản phẩm',
    videoWalkSourceTip: 'Mẹo: Chức năng này hoạt động tốt nhất với ảnh được tạo từ chế độ "Người Mẫu".',
    videoGenericSourceTip: 'Mẹo: Sử dụng ảnh đã tách nền (từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm") để có kết quả đẹp nhất.',
    video360Options: 'Tùy chỉnh (nâng cao)',
    video360Placeholder: 'Mặc định: Video xoay 360° trên nền trắng',
    videoCreativeOptions: '2. Chọn ý tưởng video',
    videoCreativeProductName: 'Tên sản phẩm (để điền vào prompt):',
    videoCreativeProductNamePlaceholder: 'Ví dụ: Váy Dạ Hội Lấp Lánh',
    videoShowIdeas: 'Hiện danh sách ý tưởng',
    videoHideIdeas: 'Ẩn danh sách ý tưởng',
    videoGetIdea: 'Lấy ý tưởng',
    videoPromptHelper: 'Trợ lý Prompt',
    videoCreativePrompt: 'Kịch bản video (có thể chỉnh sửa):',
    videoCreativePromptPlaceholder: 'Chọn một ý tưởng ở trên hoặc tự viết kịch bản của bạn...',
    videoWalkOptions: '2. Chọn loại người mẫu và dáng đi',
    videoWalkTypeChild: 'Trẻ em',
    videoWalkTypeAdult: 'Người lớn',
    videoWalkShowList: 'Hiện danh sách dáng đi',
    videoWalkHideList: 'Ẩn danh sách dáng đi',
    videoWalkPrompt: 'Kịch bản dáng đi (có thể chỉnh sửa):',
    videoWalkPromptPlaceholder: 'Chọn một dáng đi ở trên hoặc tự tùy chỉnh...',
    videoFormat: '3. Chọn định dạng video',
    videoVertical: 'Video Dọc (9:16)',
    videoHorizontal: 'Video Ngang (16:9)',
    videoCreating: 'Đang tạo video',
    videoCreateButton: 'Tạo Video',
    videoLifetimeQuotaTitle: 'Lỗi Hạn Ngạch Trọn Đời',
    videoLifetimeQuotaDesc: 'API Key này đã hết hạn ngạch trọn đời để tạo video. Đây là giới hạn của Google và không thể reset.',
    videoLifetimeQuotaOptions: 'Bạn có các lựa chọn sau:',
    videoLifetimeQuotaOption1: 'Sử dụng key thay thế:',
    videoLifetimeQuotaOption1Link: 'Nhận Key tại đây',
    videoLifetimeQuotaOption2: 'Chuyển sang dùng các tính năng tạo ảnh khác.',
    videoDone: 'Tạo video thành công!',
    videoDownload: 'Tải Video',
    videoRewritePrompt: 'Nâng cấp ý tưởng (PRO)',
    videoRewriting: 'Đang tối ưu...',
    
    // Creative (Background) Tab
    creativeBgUploadTitle: '1. Tải lên ảnh sản phẩm (đã tách nền)',
    creativeBgUploadTip: 'Mẹo: Để có kết quả tốt nhất, hãy dùng ảnh đã được tạo từ "Ma-nơ-canh Vô hình" hoặc "Tách Sản Phẩm".',
    creativeBgOptionsTitle: '2. Chọn loại hiệu ứng',
    creativeBgCreating: 'Đang tạo phông nền...',
    creativeBgCreateButton: 'Tạo Phông Nền',
    removeWatermark: 'Xóa Watermark - Chữ và dấu trên ảnh',
    removingWatermark: 'Đang xóa watermark...',
    
    // Ad Copy Results
    adCopyResultTitle: 'Kết quả bài viết',
    adCopyLoading: 'AI đang phân tích và viết bài...',
    adCopyResultSources: 'Nguồn tham khảo:',
    adCopyResultPlaceholder: 'Nội dung quảng cáo sẽ xuất hiện ở đây.',
    audioGenerating: 'Đang tạo giọng đọc...',
    audioGenerate: 'Tạo giọng đọc MP3',
    imageFromTextGenerating: 'Đang tạo ảnh...',
    imageFromTextGenerate: 'Tạo ảnh cho nội dung này',
    audioDownload: 'Tải âm thanh',
    adCopyCopy: 'Sao chép',
    adCopyCopied: 'Đã sao chép!',
    adCopySpeak: 'Đọc bài viết',
    adCopyStop: 'Dừng đọc',
    imageFromTextResultTitle: 'Ảnh được tạo từ nội dung',
    imageFromTextResultAlt: 'Ảnh quảng cáo được tạo bởi AI',
    close: 'Đóng',
    // Custom Audio Player
    playerPlay: 'Phát',
    playerPause: 'Tạm dừng',
    playerStop: 'Dừng',
    playerDownload: 'Tải về file âm thanh',

    // Quota Error
    quotaErrorTitle: 'Lỗi Hạn Ngạch API',
    quotaErrorDesc: 'Hạn ngạch API cho Project này đã được sử dụng hết. Vui lòng sử dụng một API Key từ một Google Cloud Project khác.',
    quotaStep1: 'Bước 1: Tạo một Google Cloud Project HOÀN TOÀN MỚI.',
    quotaStep2: 'Bước 2: Trong Project mới đó, hãy BẬT (ENABLE) "Generative Language API".',
    quotaStep2Link: 'Bật tại đây',
    quotaStep3: 'Bước 3: Tạo một API Key mới trong Project đó và dán vào ứng dụng.',
    
    // Aspect Ratio
    aspectRatio: '3. Tỷ lệ khung hình',
    
    // Prompt Keys for dynamic interpolation
    modelSeasonalPrompt: '{0}: {1}',
    productSeasonalPrompt: '{0}: {1}',

    // Placeholder for complex data to avoid runtime errors
    creativeConceptPrompts: [
        'Một poster phim hành động của sản phẩm, với hiệu ứng cháy nổ và ánh sáng kịch tính.',
        'Sản phẩm được nhân cách hóa thành một nhân vật hoạt hình dễ thương đang phiêu lưu trong một thế giới thần tiên.',
        'Ảnh chụp macro sản phẩm, nhấn mạnh vào chất liệu vải, với các giọt nước đọng trên bề mặt.',
        'Sản phẩm được trưng bày trong một viện bảo tàng nghệ thuật, như một tác phẩm điêu khắc quý giá.'
    ],
    
    // Creative Prompts Data
    creativePromptsData: [
      { season: 'Nghệ Thuật & Phim Ảnh', items: [
          { title: 'Poster Phim Hành Động', description: 'Hiệu ứng cháy nổ, khói lửa, kịch tính, bom tấn Hollywood.', prompt: 'Một poster phim hành động bom tấn với sản phẩm là nhân vật chính, hiệu ứng cháy nổ hoành tráng, tia lửa điện, khói bụi và ánh sáng kịch tính tương phản cao.' },
          { title: 'Phong Cách Anime', description: 'Nét vẽ hoạt hình Nhật Bản, bầu trời xanh, mây trắng, rực rỡ.', prompt: 'Sản phẩm được vẽ theo phong cách Anime Nhật Bản chất lượng cao, bầu trời xanh thẳm, mây trắng cuồn cuộn, ánh sáng rực rỡ và các chi tiết lấp lánh.' },
          { title: 'Tranh Sơn Dầu Cổ Điển', description: 'Nét cọ sơn dầu, khung cảnh thời Phục Hưng, sang trọng, nghệ thuật.', prompt: 'Sản phẩm xuất hiện như một kiệt tác trong bức tranh sơn dầu thời Phục Hưng, với các nét cọ dày, ánh sáng chiaroscuro huyền bí và khung cảnh cổ điển sang trọng.' },
          { title: 'Cyberpunk Neon', description: 'Thành phố tương lai, đèn neon xanh tím, mưa, phản chiếu.', prompt: 'Sản phẩm đặt trong thành phố Cyberpunk tương lai, rực rỡ với đèn neon xanh và tím, đường phố ướt mưa phản chiếu ánh sáng, không khí công nghệ cao.' }
      ]},
      { season: 'Thiên Nhiên & Giả Tưởng', items: [
          { title: 'Đảo Bay Thần Tiên', description: 'Sản phẩm trên hòn đảo bay lơ lửng, thác nước, mây trôi.', prompt: 'Sản phẩm nằm trên một hòn đảo bay lơ lửng giữa bầu trời, có thác nước nhỏ chảy xuống, dây leo xanh mướt và những đám mây trôi bồng bềnh xung quanh.' },
          { title: 'Thế Giới Tí Hon', description: 'Sản phẩm khổng lồ trong khu rừng nấm hoặc thành phố tí hon.', prompt: 'Sản phẩm khổng lồ đặt giữa một khu rừng nấm tí hon phát sáng, với những ngôi nhà nhỏ xíu và cư dân tí hon đang ngước nhìn.' },
          { title: 'Băng Giá Vĩnh Cửu', description: 'Hang động băng, tinh thể tuyết, ánh sáng xanh lạnh lẽo.', prompt: 'Sản phẩm đóng băng nghệ thuật trong một hang động băng giá vĩnh cửu, xung quanh là các tinh thể tuyết lấp lánh và ánh sáng xanh dương lạnh lẽo, huyền bí.' },
          { title: 'Sa Mạc Huyền Bí', description: 'Cát vàng trải dài, bầu trời đầy sao, kim tự tháp, ảo ảnh.', prompt: 'Sản phẩm nằm giữa sa mạc cát vàng mênh mông dưới bầu trời đêm đầy sao dải ngân hà, phía xa là bóng dáng kim tự tháp và ảo ảnh lung linh.' }
      ]},
      { season: 'Hiệu Ứng & Chất Liệu', items: [
          { title: 'Bùng Nổ Nước', description: 'Tia nước bắn tung tóe, sảng khoái, tinh khiết, slow-motion.', prompt: 'Sản phẩm tương tác với dòng nước bùng nổ mạnh mẽ, các giọt nước bắn tung tóe xung quanh tạo thành vương miện nước, chụp ở tốc độ cao sắc nét.' },
          { title: 'Khói Màu Nghệ Thuật', description: 'Những dải khói màu uốn lượn, ma mị, mềm mại bao quanh.', prompt: 'Sản phẩm được bao quanh bởi những dải khói màu (hồng, xanh, tím) uốn lượn nghệ thuật, tạo cảm giác ma mị, mềm mại và bí ẩn.' },
          { title: 'Vàng Chảy Sang Trọng', description: 'Dòng vàng lỏng chảy quanh sản phẩm, kim loại, cao cấp.', prompt: 'Sản phẩm được bao phủ một phần bởi dòng vàng lỏng đang chảy xuống, tạo cảm giác kim loại nóng chảy, sang trọng, quyền lực và đắt tiền.' }
      ]}
    ],

    // Video Creative Ideas
    videoCreativeConceptPrompts: [
        'Video cinematic quay chậm, máy quay bay vòng quanh sản phẩm đang trôi nổi giữa một vườn hoa anh đào.',
        'Video stop-motion vui nhộn, sản phẩm tự di chuyển và nhảy múa theo điệu nhạc.',
        'Video quảng cáo theo phong cách retro thập niên 80, với màu sắc neon và hiệu ứng hình ảnh cổ điển.',
        'Cận cảnh sản phẩm với hiệu ứng mưa rơi chậm (slow motion rain), từng giọt nước va chạm vào bề mặt sản phẩm.',
        'Máy quay bay drone (FPV drone shot) lao nhanh qua các tòa nhà thành phố rồi dừng lại trước sản phẩm khổng lồ.',
        'Hiệu ứng tan biến (disintegration effect), sản phẩm từ từ hình thành từ hàng ngàn hạt bụi vàng lấp lánh.',
        'Sản phẩm đặt dưới đáy biển sâu, ánh sáng mặt trời chiếu xuyên qua làn nước xanh biếc, cá bơi xung quanh.',
        'Video timelapse quay cảnh mặt trời mọc đến lặn, bóng đổ thay đổi trên bề mặt sản phẩm.',
        'Hiệu ứng đóng băng thời gian (bullet time), camera xoay quanh sản phẩm trong khi mọi thứ xung quanh đứng yên.',
        'Sản phẩm phát sáng trong đêm tối giữa rừng đom đóm lung linh huyền ảo.',
        'Cảnh quay macro cực cận (extreme close-up) lướt qua các chi tiết vải/bề mặt của sản phẩm.',
        'Sản phẩm lơ lửng trong môi trường không trọng lực, các vật thể nhỏ trôi nổi xung quanh.',
        'Hiệu ứng gương vô cực (infinity mirror), hàng ngàn phản chiếu của sản phẩm tạo chiều sâu hút mắt.',
        'Sản phẩm xuất hiện từ làn khói màu hồng và tím cuồn cuộn đầy bí ẩn.',
        'Video phong cách Cyberpunk, sản phẩm đặt trên đường phố ướt mưa với đèn neon phản chiếu.',
        'Hiệu ứng X-quang quét qua sản phẩm, để lộ cấu trúc bên trong (giả lập) rồi trở lại bình thường.',
        'Sản phẩm được bao bọc bởi ngọn lửa xanh ma thuật nhưng không bị cháy.',
        'Video phong cách tối giản (minimalist), nền trắng hoàn toàn, chỉ có bóng đổ và ánh sáng di chuyển.',
        'Sản phẩm rơi từ trên cao xuống nước, tạo ra bọt khí và sóng nước chấn động (high speed camera).',
        'Hiệu ứng vẽ phác thảo (sketch effect) chuyển dần sang hình ảnh thực tế của sản phẩm.',
        'Camera đi xuyên qua lỗ kim hoặc khe hẹp để mở ra khung cảnh hoành tráng có sản phẩm.',
        'Sản phẩm đặt trên một tảng băng trôi giữa đại dương bao la.',
        'Hiệu ứng kính vạn hoa (kaleidoscope) tạo ra các hoa văn trừu tượng từ hình ảnh sản phẩm.',
        'Sản phẩm đang được lắp ráp tự động bởi các cánh tay robot trong nhà máy tương lai.',
        'Video phong cách Noir (đen trắng), ánh sáng tương phản cao, tạo cảm giác trinh thám, bí ẩn.',
        'Sản phẩm đặt trên mây, ánh sáng thiên đường chiếu rọi.',
        'Hiệu ứng Glitch art, hình ảnh sản phẩm bị nhiễu sóng kỹ thuật số tạo phong cách hiện đại.',
        'Sản phẩm biến hình (morphing) từ dạng lỏng sang dạng rắn.',
        'Sản phẩm đặt giữa sa mạc cát vàng, gió thổi cát bay qua bề mặt.',
        'Video quay theo phong cách Wes Anderson, bố cục đối xứng hoàn hảo, màu sắc pastel.',
        'Sản phẩm nằm trong một quả cầu tuyết (snow globe) đang được lắc nhẹ.',
        'Hiệu ứng Dolly Zoom (Vertigo effect) tạo cảm giác nền phía sau bị kéo dãn ra xa.',
        'Sản phẩm được dây leo và hoa nở bao quanh nhanh chóng (time-lapse growing).',
        'Sản phẩm đặt trên mặt trăng, phía sau là trái đất xanh rực rỡ.',
        'Hiệu ứng mực loang trong nước (ink in water) tạo nền nghệ thuật cho sản phẩm.',
        'Video phong cách truyện tranh (comic book), với các ô thoại và hiệu ứng hành động.',
        'Sản phẩm phát ra tia sét năng lượng mạnh mẽ.',
        'Quay cảnh sản phẩm phản chiếu qua mắt của một người mẫu (eye reflection shot).',
        'Sản phẩm đặt trên bàn tiệc sang trọng kiểu hoàng gia với nến và ly rượu.',
        'Hiệu ứng Low Poly, sản phẩm biến đổi từ các khối đa giác đơn giản thành chi tiết.',
        'Sản phẩm trôi trên dòng sông dung nham nóng chảy (nhưng vẫn an toàn).',
        'Video phong cách VHS cũ kỹ, nhiễu hạt, tạo cảm giác hoài cổ.',
        'Sản phẩm được chiếu sáng bởi đèn laser quét qua lại trong phòng tối.',
        'Cảnh quay từ góc nhìn thứ nhất (POV) của người đang mở hộp sản phẩm (unboxing).',
        'Sản phẩm bay lượn giữa cơn bão nhưng vẫn đứng vững vàng.',
        'Hiệu ứng Origami, sản phẩm được gấp lại từ giấy rồi biến thành thật.',
        'Sản phẩm đặt trong rừng pha lê lấp lánh nhiều màu sắc.',
        'Video phong cách Stop Motion bằng đất sét (Claymation).',
        'Sản phẩm là trung tâm của vụ nổ bột màu (color powder explosion).',
        'Video quay dưới kính hiển vi, soi vào từng sợi vải/chi tiết nhỏ nhất.',
        'Sản phẩm đặt trên đĩa than đang quay, ánh sáng vintage ấm áp.',
        'Hiệu ứng bóng ma (ghost trail) khi sản phẩm di chuyển.',
        'Sản phẩm đặt trong không gian ma trận (Matrix code) với các dòng code xanh chảy xuống.'
    ],
    
    // Walking Prompts - Child
    childWalkPromptsData: [
        { season: 'Dáng Đi Cơ Bản', items: [
            { title: 'Đi bộ vui vẻ', description: 'Bé đi bộ tự nhiên, mỉm cười tươi tắn.', prompt: 'A child model walking naturally forward, smiling brightly.' },
            { title: 'Chạy nhảy năng động', description: 'Bé chạy nhẹ nhàng, thể hiện sự năng động.', prompt: 'A child model running playfully forward, full of energy.' },
            { title: 'Đi rón rén', description: 'Bé đi nhón chân nhẹ nhàng, vẻ mặt tò mò.', prompt: 'A child model tiptoeing forward quietly, looking curious and mischievous.' },
            { title: 'Bước đi mạnh mẽ', description: 'Bé bước đi dứt khoát, vung tay mạnh.', prompt: 'A child model marching forward with strong, determined steps.' }
        ]},
        { season: 'Vui Chơi & Hoạt Động', items: [
            { title: 'Cầm bóng bay', description: 'Bé đi bộ cầm chùm bóng bay rực rỡ.', prompt: 'A child model walking forward holding a bunch of colorful balloons.' },
            { title: 'Nhảy lò cò', description: 'Bé nhảy lò cò một chân vui nhộn.', prompt: 'A child model hopping forward on one leg, playing hopscotch style.' },
            { title: 'Đá bóng', description: 'Bé vừa đi vừa dẫn quả bóng dưới chân.', prompt: 'A child model walking while dribbling a soccer ball with their feet.' },
            { title: 'Thổi bong bóng', description: 'Bé đi bộ và thổi bong bóng xà phòng.', prompt: 'A child model walking slowly while blowing soap bubbles.' },
            { title: 'Ôm gấu bông', description: 'Bé đi bộ ôm chặt chú gấu bông yêu thích.', prompt: 'A child model walking forward hugging a teddy bear tightly.' },
            { title: 'Che ô đi mưa', description: 'Bé đi dưới mưa, cầm chiếc ô nhỏ xoay tròn.', prompt: 'A child model walking in the rain holding a small colorful umbrella and spinning it.' },
            { title: 'Dắt cún con', description: 'Bé đi dạo cùng chú chó nhỏ.', prompt: 'A child model walking forward holding a leash with a cute puppy.' },
            { title: 'Đạp xe đạp', description: 'Bé đạp chiếc xe 3 bánh tiến về phía trước.', prompt: 'A child model riding a small tricycle forward.' },
            { title: 'Trượt ván', description: 'Bé đứng trên ván trượt lướt nhẹ.', prompt: 'A child model skateboarding slowly forward, balancing carefully.' },
            { title: 'Cầm chong chóng', description: 'Bé chạy để chong chóng quay tít.', prompt: 'A child model running forward holding a spinning pinwheel.' }
        ]},
        { season: 'Cảm Xúc & Biểu Cảm', items: [
            { title: 'Ngạc nhiên', description: 'Bé đi bộ, mắt mở to nhìn xung quanh trầm trồ.', prompt: 'A child model walking slowly, looking around with wide eyes in amazement and wonder.' },
            { title: 'E thẹn', description: 'Bé đi chậm, hơi cúi đầu, cười bẽn lẽn.', prompt: 'A child model walking shyly, looking down slightly with a bashful smile.' },
            { title: 'Hào hứng', description: 'Bé vừa đi vừa vẫy tay chào mọi người.', prompt: 'A child model walking forward excitedly, waving hands to the camera.' },
            { title: 'Suy tư', description: 'Bé đi chậm rãi, tay để sau lưng như ông cụ non.', prompt: 'A child model walking slowly with hands behind back, looking thoughtful.' },
            { title: 'Tinh nghịch', description: 'Bé vừa đi vừa làm mặt xấu trêu đùa.', prompt: 'A child model walking forward making a funny playful face.' },
            { title: 'Tự hào', description: 'Bé đi ngẩng cao đầu, khoe chiếc áo mới.', prompt: 'A child model walking proudly with chin up, showing off their outfit.' },
            { title: 'Buồn ngủ', description: 'Bé đi dụi mắt, ngáp dài, trông đáng yêu.', prompt: 'A child model walking slowly, rubbing eyes and yawning sleepily.' }
        ]}
    ],
    
    // Walking Prompts - Adult
    adultWalkPromptsData: [
        { season: 'Dáng Đi Cơ Bản', items: [
            { title: 'Catwalk chuyên nghiệp', description: 'Dáng đi người mẫu chuẩn, tự tin, mắt nhìn thẳng.', prompt: 'A fashion model walking professionally on a runway, confident gaze, steady pace.' },
            { title: 'Đi dạo phố', description: 'Dáng đi tự nhiên, thoải mái, nhìn ngắm xung quanh.', prompt: 'A model walking casually down a street, looking around, relaxed demeanor.' },
            { title: 'Bước đi vội vã', description: 'Dáng đi nhanh, năng động như đang bận rộn.', prompt: 'A model walking briskly, energetic and purposeful.' },
            { title: 'Đi chậm thư giãn', description: 'Dáng đi thong thả, tận hưởng không khí.', prompt: 'A model walking slowly and relaxing, enjoying the atmosphere.' }
        ]}
    ],
    
    // Seasonal Prompts
    seasonalPromptsBaseData: [
        { season: 'Mùa Lễ Hội', items: [
            { title: 'Tết Nguyên Đán', description: 'Hoa đào, hoa mai, câu đối đỏ, không khí xuân.', prompt: 'A festive Lunar New Year background with peach blossoms, apricot blossoms, red lanterns, and traditional decorations.' },
            { title: 'Giáng Sinh', description: 'Cây thông, tuyết trắng, hộp quà, đèn lấp lánh.', prompt: 'A cozy Christmas setting with a decorated pine tree, snow, gift boxes, and twinkling warm lights.' },
            { title: 'Trung Thu', description: 'Đèn lồng, trăng tròn, bánh trung thu.', prompt: 'A Mid-Autumn Festival setting with colorful lanterns, a full moon, and mooncakes.' }
        ]},
        { season: 'Các Mùa Trong Năm', items: [
            { title: 'Mùa Xuân', description: 'Vườn hoa nở rộ, cây cối xanh tươi, nắng ấm.', prompt: 'A fresh spring garden with blooming flowers, lush greenery, and warm sunlight.' },
            { title: 'Mùa Hè', description: 'Bãi biển, cát trắng, nắng vàng, bầu trời xanh.', prompt: 'A sunny summer beach scene with white sand, blue ocean, and clear sky.' },
            { title: 'Mùa Thu', description: 'Lá vàng rơi, công viên mùa thu, lãng mạn.', prompt: 'A romantic autumn park with falling golden leaves and soft lighting.' },
            { title: 'Mùa Đông', description: 'Cảnh tuyết rơi, đường phố mùa đông, áo ấm.', prompt: 'A snowy winter street scene with falling snowflakes and a cold atmosphere.' }
        ]}
    ],
    
    // Advertising Backdrops
    advertisingBackdropPrompts: [
        { season: 'Studio Chuyên Nghiệp', items: [
            { title: 'Phông xám tối giản', description: 'Nền xám trơn, ánh sáng studio, sang trọng.', prompt: 'A professional minimalist grey studio background with soft studio lighting.' },
            { title: 'Phông trắng vô cực', description: 'Nền trắng sạch sẽ, không góc cạnh.', prompt: 'A clean, seamless infinite white background, commercial photography style.' },
            { title: 'Phông màu pastel', description: 'Nền màu pastel nhẹ nhàng (hồng, xanh, vàng).', prompt: 'A soft pastel colored studio background (pink, blue, or yellow), trendy and cute.' }
        ]},
        { season: 'Sang Trọng & Đẳng Cấp', items: [
            { title: 'Đá cẩm thạch', description: 'Nền đá marble sang trọng, vân đá đẹp.', prompt: 'A luxurious marble background with elegant textures.' },
            { title: 'Kiến trúc hiện đại', description: 'Tòa nhà kính, bê tông, phong cách modern.', prompt: 'A modern architectural background with glass and concrete structures.' }
        ]}
    ]
  }
};
