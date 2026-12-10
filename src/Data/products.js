import Laptop from "../assets/products/Laptop.png";
import Smartphone from "../assets/products/Smartphone.png";
import Smartwatch from "../assets/products/Smartwatch.png";
import Sneakers from "../assets/products/Sneakers.png";
import WirelessEarbuds from "../assets/products/Wireless Earbuds.png";
import WirelessHeadphones from "../assets/products/Wireless Headphones.png";
import appleIphone from "../assets/products/appleIphone.png";
import TableFan from "../assets/products/TableFan.webp";
import DiningTable from "../assets/products/DiningTable.webp";
import girlDress from "../assets/products/girlDress.png";
import camera from "../assets/products/camera.webp";
import lipstick from "../assets/products/lipstick.png";
import babyDress from "../assets/products/babyDress.png";
import faceSerum from "../assets/products/faceSerum.png";
import BlueRedmi from "../assets/products/BlueRedmi.png";
import BluetoothSpeaker from "../assets/products/Bluetooth-speaker.webp";
import WashingMachine from "../assets/products/washing-machine.webp";
import chair from "../assets/products/chair.png";
import Anarkali from "../assets/products/Anarkali.png";
import perfume from "../assets/products/perfume.png";
import boyShirt from "../assets/products/boyShirt.png";
import lamp from "../assets/products/lamp.png";
import oneplus from "../assets/products/oneplus.png";
import bigSpeakers from "../assets/products/bigSpeakers.png";
import Refrigerator from "../assets/products/refrigerator.webp";
import bed from "../assets/products/bed.png";
import formal from "../assets/products/formal.png";
import moisturizer from "../assets/products/moisturizer.png";
import AirConditioner from "../assets/products/air-conditioner.webp";
import princessDress from "../assets/products/princessDress.png";
import Samsung from "../assets/products/Samsung.png";
import smallSpeakers from "../assets/products/smallSpeakers.png";
import SmartTV from "../assets/products/tv.webp";
import bookshelf from "../assets/products/bookshelf.png";
import slippers from "../assets/products/slippers.png";
import sunscreen from "../assets/products/sunscreen.png";
import shoe from "../assets/products/shoe.png";
import shampoo from "../assets/products/shampoo.png";
import Vivo from "../assets/products/Vivo.png";
import charger from "../assets/products/charger.png";
import Microwave from "../assets/products/Microwave.png";
import sofa from "../assets/products/sofa.png";
import saree1 from "../assets/products/saree-1.png";
import nailPolish from "../assets/products/nailPolish.png";
import MixerGrinder from "../assets/products/MixerGrinder.png";
import shoeRack from "../assets/products/ShoeRack.png";
import gelMoisturiser from "../assets/products/gelMoisturiser.png";
import saree2 from "../assets/products/saree-2.png";
import wardrope from "../assets/products/Wardrobe.png";
import eyeshadow from "../assets/products/eyeshadow.png";


const products = [


    {
        id: 1, name: "Wireless Earbuds", category: "Electronics",
        image: WirelessEarbuds, originalprice: 2999, price: 1499, rating: 4.5, discount: 50,
        description: "Enjoy immersive sound with these stylish wireless earbuds. Designed for everyday use, they offer a comfortable fit, clear audio, and convenient wireless connectivity. Perfect for music, calls, workouts, and travel.",
        specification: "Bluetooth 5.3, 24-hour battery life, built-in microphone",
        warranty: "1 Year", Stock: 25
    },

    {
        id: 2, name: "Smartwatch", category: "Electronics",
        image: Smartwatch, originalprice: 3999, price: 1999, rating: 4.3, discount: 50,
        description: "Stay connected and active with this stylish smartwatch. Track your daily activities, manage notifications, and monitor your fitness goals. Its modern design complements both casual and professional outfits.",
        specification: "1.85-inch display, heart rate monitor, fitness tracking, 7-day battery life",
        warranty: "1 Year", Stock: 18
    },

    {
        id: 3, name: "Sneakers", category: "Fashion",
        image: Sneakers, originalprice: 2499, price: 999, rating: 4.2, discount: 60,
        description: "Step into comfort and style with these fashionable sneakers. Designed with a lightweight construction and comfortable cushioning, they are perfect for walking, casual outings, and everyday wear.",
        specification: "Breathable mesh, rubber sole, lightweight design, cushioned footbed",
        warranty: "3 Months", Stock: 30
    },

    {
        id: 4, name: "Wireless Headphones", category: "Electronics",
        image: WirelessHeadphones, originalprice: 3999, price: 2399, rating: 4.6, discount: 40,
        description: "Experience rich sound and deep bass with these wireless headphones. The comfortable over-ear design and wireless connectivity make them ideal for music, movies, gaming, and everyday entertainment.",
        specification: "Bluetooth 5.3, deep bass, noise cancellation, 40-hour battery life",
        warranty: "1 Year", Stock: 15
    },

    {
        id: 5, name: "Smartphone", category: "Mobile",
        image: Smartphone, originalprice: 19999, price: 12999, rating: 4.4, discount: 35,
        description: "Experience smooth performance and stunning visuals with this modern smartphone. Designed for everyday multitasking, photography, entertainment, and seamless communication, it combines functionality with a stylish design.",
        specification: "6.5-inch display, 8GB RAM, 128GB storage, 50MP camera, 5000mAh battery",
        warranty: "1 Year", Stock: 12
    },

    {
        id: 6, name: "Laptop", category: "Electronics",
        image: Laptop, originalprice: 59999, price: 44999, rating: 4.7, discount: 25,
        description: "Enhance your productivity with this sleek and versatile laptop. Ideal for work, studies, programming, and entertainment, it offers a comfortable computing experience and a portable design for everyday use.",
        specification: "Intel Core i5, 16GB RAM, 512GB SSD, 15.6-inch Full HD display",
        warranty: "1 Year", Stock: 10
    },

    {
        id: 7, name: "Apple iPhone", category: "Mobile",
        image: appleIphone, originalprice: 79999, price: 59999, rating: 4.8, discount: 25,
        description: "Experience premium performance, stunning photography and smooth multitasking with this stylish Apple iPhone. Perfect for everyday use, gaming and entertainment.",
        specification: "6.1-inch OLED display, 128GB storage, 48MP camera, 5G connectivity",
        warranty: "1 Year", Stock: 15
    },

    {
        id: 8, name: "Canon DSLR Camera", category: "Electronics",
        image: camera, originalprice: 44999, price: 35999, rating: 4.6, discount: 20,
        description: "Capture beautiful memories with this high-quality DSLR camera. Ideal for photography enthusiasts, travel and special occasions.",
        specification: "24.1MP CMOS sensor, 18-55mm lens, Full HD video, Wi-Fi connectivity",
        warranty: "1 Year", Stock: 12
    },

    {
        id: 9, name: "Table Fan", category: "Appliances",
        image: TableFan, originalprice: 2499, price: 1499, rating: 4.3, discount: 40,
        description: "Enjoy refreshing airflow with this compact and stylish table fan. Its lightweight design makes it ideal for bedrooms, study rooms and offices.",
        specification: "400mm blade sweep, 3 speed settings, adjustable tilt, oscillation",
        warranty: "1 Year", Stock: 28
    },

    {
        id: 10, name: "4-Seater Dining Table Set", category: "Furniture",
        image: DiningTable, originalprice: 24999, price: 17499, rating: 4.5, discount: 30,
        description: "Enhance your dining space with this elegant wooden dining table set. Featuring comfortable cushioned chairs and a stylish tabletop, it is perfect for family meals.",
        specification: "Wooden frame, 4 cushioned chairs, marble-finish tabletop",
        warranty: "1 Year", Stock: 8
    },

    {
        id: 11, name: "Baby's Floral Frock Dress", category: "Fashion",
        image: girlDress, originalprice: 1999, price: 999, rating: 4.4, discount: 50,
        description: "Elevate your wardrobe with this elegant floral frock dress. Its lightweight fabric and flowing design offer comfort and style for casual outings and special occasions.",
        specification: "Georgette fabric, floral print, puff sleeves, maxi length, sizes 1 to 3 years ",
        warranty: "No Warranty", Stock: 35
    },

    {
        id: 12, name: "Matte Lipstick", category: "Beauty",
        image: lipstick, originalprice: 599, price: 299, rating: 4.4, discount: 50,
        description: "Enhance your look with this richly pigmented lipstick that delivers vibrant colour and a smooth matte finish. Perfect for everyday wear and special occasions.",
        specification: "Matte finish, creamy texture, rich pigmentation, 4g",
        warranty: "No Warranty", Stock: 40
    },

    {
        id: 13, name: "Baby Floral Frock", category: "Fashion",
        image: babyDress, originalprice: 1499, price: 749, rating: 4.5, discount: 50,
        description: "Dress your little one in this adorable floral frock. Its soft fabric and comfortable design make it perfect for birthday parties and family celebrations.",
        specification: "Soft cotton blend, floral pattern, bow detailing, ages 1 to 5 years",
        warranty: "No Warranty", Stock: 25
    },

    {
        id: 14, name: "Radiance Face Serum", category: "Beauty",
        image: faceSerum, originalprice: 999, price: 599, rating: 4.3, discount: 40,
        description: "Refresh your skincare routine with this lightweight face serum. Its smooth texture absorbs easily and helps maintain hydrated, healthy-looking skin.",
        specification: "30ml, lightweight formula, dropper bottle, daily skincare",
        warranty: "No Warranty", Stock: 30
    },

    {
        id: 15, name: "Redmi Note Smartphone", category: "Mobile",
        image: BlueRedmi, originalprice: 19999, price: 14999, rating: 4.4, discount: 25,
        description: "Enjoy reliable performance, vibrant visuals and seamless multitasking with this stylish blue Redmi smartphone. Ideal for photography, gaming and everyday entertainment.",
        specification: "6.67-inch display, 8GB RAM, 128GB storage, 50MP camera, 5000mAh battery",
        warranty: "1 Year", Stock: 22
    },

    {
        id: 16, name: "Portable Bluetooth Speaker", category: "Electronics",
        image: BluetoothSpeaker, originalprice: 2999, price: 1799, rating: 4.5, discount: 40,
        description: "Enjoy powerful sound and rich bass with this portable Bluetooth speaker. Its compact design makes it suitable for travel, parties and everyday listening.",
        specification: "Bluetooth 5.3, 10W output, 12-hour battery life, USB charging",
        warranty: "1 Year", Stock: 24
    },
    {
        id: 17, name: "Front Load Washing Machine", category: "Appliances",
        image: WashingMachine, originalprice: 34999, price: 27999, rating: 4.5, discount: 20,
        description: "Make laundry easier with this efficient front-load washing machine. Designed to deliver powerful cleaning while maintaining fabric quality.",
        specification: "7kg capacity, fully automatic, 1200 RPM, multiple wash programs",
        warranty: "2 Years", Stock: 14
    },

    {
        id: 18, name: "Wooden Cushioned Chair", category: "Furniture",
        image: chair, originalprice: 4999, price: 2999, rating: 4.3, discount: 40,
        description: "Add comfort and elegance to your home with this beautifully crafted wooden chair featuring a soft cushioned seat and sturdy construction.",
        specification: "Solid wood frame, fabric cushion, polished finish",
        warranty: "1 Year", Stock: 20
    },

    {
        id: 19, name: "Traditional Anarkali Dress", category: "Fashion",
        image: Anarkali, originalprice: 3999, price: 2399, rating: 4.6, discount: 40,
        description: "Celebrate special occasions in this elegant Anarkali dress featuring beautiful embroidery and a graceful flowing silhouette.",
        specification: "Embroidered fabric, full-length design, matching dupatta, sizes S to XXL",
        warranty: "No Warranty", Stock: 25
    },

    {
        id: 20, name: "Luxury Floral Perfume", category: "Beauty",
        image: perfume, originalprice: 1999, price: 999, rating: 4.5, discount: 50,
        description: "Discover an elegant floral fragrance with a refreshing blend of delicate and sophisticated notes. Perfect for everyday wear and special occasions.",
        specification: "100ml, Eau de Parfum, floral fragrance, spray bottle",
        warranty: "No Warranty", Stock: 35
    },

    {
        id: 21, name: "Men's Casual Shirt", category: "Fashion",
        image: boyShirt, originalprice: 1799, price: 899, rating: 4.3, discount: 50,
        description: "Upgrade your everyday wardrobe with this stylish casual shirt. Its breathable fabric and comfortable fit make it ideal for casual outings.",
        specification: "Cotton blend, button closure, regular fit, sizes S to XXL",
        warranty: "No Warranty", Stock: 40
    },

    {
        id: 22, name: "Modern Wooden Floor Lamp", category: "Furniture",
        image: lamp, originalprice: 3999, price: 2399, rating: 4.4, discount: 40,
        description: "Create a warm and inviting atmosphere with this elegant tripod floor lamp. Its modern wooden design complements living rooms and bedrooms.",
        specification: "Wooden tripod stand, fabric lampshade, LED bulb compatible",
        warranty: "1 Year", Stock: 18
    },

    {
        id: 23, name: "OnePlus 5G Smartphone", category: "Mobile",
        image: oneplus, originalprice: 34999, price: 27999, rating: 4.6, discount: 20,
        description: "Experience seamless multitasking, vibrant visuals and smooth performance with this premium OnePlus smartphone.",
        specification: "6.7-inch AMOLED display, 8GB RAM, 256GB storage, 50MP camera, 5G",
        warranty: "1 Year", Stock: 16
    },

    {
        id: 24, name: "Multimedia Home Theatre Speakers", category: "Electronics",
        image: bigSpeakers, originalprice: 5999, price: 3599, rating: 4.5, discount: 40,
        description: "Enjoy an immersive audio experience with this powerful multimedia speaker system. Perfect for movies, music and home entertainment.",
        specification: "2.1 channel speakers, subwoofer, RGB lighting, AUX connectivity",
        warranty: "1 Year", Stock: 15
    },

    {
        id: 25, name: "Double Door Refrigerator", category: "Appliances",
        image: Refrigerator, originalprice: 32999, price: 26399, rating: 4.6, discount: 20,
        description: "Keep your food fresh and beverages cool with this spacious double-door refrigerator featuring efficient cooling and a stylish exterior.",
        specification: "260L capacity, frost-free cooling, adjustable shelves, inverter compressor",
        warranty: "1 Year", Stock: 10
    },

    {
        id: 26, name: "Premium Wooden Bed", category: "Furniture",
        image: bed, originalprice: 29999, price: 20999, rating: 4.5, discount: 30,
        description: "Transform your bedroom with this elegant wooden bed. Its durable construction and modern finish provide comfort and timeless style.",
        specification: "Queen size, engineered wood, walnut finish, sturdy headboard",
        warranty: "1 Year", Stock: 8
    },
    {
        id: 27, name: "Men's Formal Wear Set", category: "Fashion",
        image: formal, originalprice: 3999, price: 2399, rating: 4.5, discount: 40,
        description: "Achieve a sophisticated and professional look with this stylish formal wear set. Ideal for office wear, meetings and special occasions.",
        specification: "Cotton blend shirt, tailored trousers, regular fit, sizes S to XXL",
        warranty: "No Warranty", Stock: 25
    },

    {
        id: 28, name: "Daily Hydrating Moisturizer", category: "Beauty",
        image: moisturizer, originalprice: 799, price: 399, rating: 4.4, discount: 50,
        description: "Keep your skin feeling soft and hydrated with this lightweight daily moisturizer. Its smooth texture makes it suitable for everyday skincare.",
        specification: "100ml, lightweight cream, moisturizing formula, daily use",
        warranty: "No Warranty", Stock: 35
    },

    {
        id: 29, name: "Split Air Conditioner", category: "Appliances",
        image: AirConditioner, originalprice: 44999, price: 35999, rating: 4.6, discount: 20,
        description: "Enjoy a cool and comfortable indoor environment with this efficient split air conditioner featuring fast cooling and quiet operation.",
        specification: "1.5 Ton, 3 Star rating, inverter compressor, turbo cooling",
        warranty: "1 Year", Stock: 12
    },

    {
        id: 30, name: "Girls Princess Party Dress", category: "Fashion",
        image: princessDress, originalprice: 2499, price: 1499, rating: 4.7, discount: 40,
        description: "Make every celebration magical with this beautiful princess dress featuring elegant detailing and a comfortable layered design.",
        specification: "Soft net fabric, layered skirt, comfortable lining, ages 3 to 10 years",
        warranty: "No Warranty", Stock: 20
    },

    {
        id: 31, name: "Samsung Galaxy 5G Smartphone", category: "Mobile",
        image: Samsung, originalprice: 29999, price: 23999, rating: 4.6, discount: 20,
        description: "Experience impressive performance, stunning visuals and beautiful photography with this stylish Samsung Galaxy smartphone.",
        specification: "6.6-inch AMOLED display, 8GB RAM, 128GB storage, 50MP camera, 5000mAh battery",
        warranty: "1 Year", Stock: 18
    },

    {
        id: 32, name: "Compact Multimedia Speakers", category: "Electronics",
        image: smallSpeakers, originalprice: 1999, price: 999, rating: 4.3, discount: 50,
        description: "Upgrade your desktop entertainment with these compact multimedia speakers offering clear audio and a stylish space-saving design.",
        specification: "Stereo sound, USB powered, 3.5mm AUX connectivity, volume control",
        warranty: "1 Year", Stock: 30
    },

    {
        id: 33, name: "43-inch Smart LED TV", category: "Appliances",
        image: SmartTV, originalprice: 34999, price: 24499, rating: 4.7, discount: 30,
        description: "Enjoy your favourite movies, shows and entertainment on this stunning smart LED television with vibrant picture quality.",
        specification: "43-inch 4K UHD display, Wi-Fi, HDMI, USB, built-in streaming apps",
        warranty: "1 Year", Stock: 10
    },

    {
        id: 34, name: "Modern Wooden Bookshelf", category: "Furniture",
        image: bookshelf, originalprice: 8999, price: 5399, rating: 4.4, discount: 40,
        description: "Organize your books and decorative items with this elegant wooden bookshelf. Its spacious shelves complement modern home interiors.",
        specification: "Engineered wood, multiple storage shelves, polished finish",
        warranty: "1 Year", Stock: 15
    },

    {
        id: 35, name: "Women's Floral Slippers", category: "Fashion",
        image: slippers, originalprice: 699, price: 349, rating: 4.2, discount: 50,
        description: "Enjoy everyday comfort with these lightweight floral slippers featuring a soft footbed and attractive design.",
        specification: "Rubber sole, floral print, slip-on design, sizes 4 to 8",
        warranty: "No Warranty", Stock: 45
    },

    {
        id: 36, name: "SPF 50 Daily Sunscreen", category: "Beauty",
        image: sunscreen, originalprice: 799, price: 479, rating: 4.5, discount: 40,
        description: "Protect your skin during daily outdoor activities with this lightweight sunscreen designed for comfortable everyday application.",
        specification: "50ml, SPF 50, broad-spectrum UVA and UVB protection, lightweight formula",
        warranty: "No Warranty", Stock: 40
    },
    {
        id: 37, name: "Premium Casual Shoes", category: "Fashion",
        image: shoe, originalprice: 2499, price: 1499, rating: 4.4, discount: 40,
        description: "Step out in style with these comfortable casual shoes. Their lightweight design and cushioned sole make them perfect for everyday wear.",
        specification: "Breathable upper, cushioned insole, rubber outsole, sizes 6 to 10",
        warranty: "3 Months", Stock: 30
    },

    {
        id: 38, name: "Nourishing Hair Shampoo", category: "Beauty",
        image: shampoo, originalprice: 599, price: 359, rating: 4.3, discount: 40,
        description: "Refresh your hair with this nourishing shampoo designed to gently cleanse and leave your hair feeling soft, smooth and manageable.",
        specification: "300ml, gentle cleansing formula, suitable for daily hair care",
        warranty: "No Warranty", Stock: 45
    },

    {
        id: 39, name: "Vivo 5G Smartphone", category: "Mobile",
        image: Vivo, originalprice: 24999, price: 19999, rating: 4.5, discount: 20,
        description: "Enjoy stylish design, impressive photography and smooth everyday performance with this versatile Vivo smartphone.",
        specification: "6.67-inch AMOLED display, 8GB RAM, 128GB storage, 50MP camera, 5000mAh battery",
        warranty: "1 Year", Stock: 20
    },

    {
        id: 40, name: "33W Fast Charging Adapter", category: "Electronics",
        image: charger, originalprice: 1499, price: 749, rating: 4.4, discount: 50,
        description: "Charge your compatible devices quickly and conveniently with this compact fast-charging adapter and durable USB cable.",
        specification: "33W output, USB Type-C cable, compact design, overcharge protection",
        warranty: "6 Months", Stock: 35
    },

    {
        id: 41, name: "Convection Microwave Oven", category: "Appliances",
        image: Microwave, originalprice: 14999, price: 10499, rating: 4.5, discount: 30,
        description: "Prepare delicious meals effortlessly with this versatile microwave oven featuring convenient cooking, reheating and defrosting functions.",
        specification: "25L capacity, digital display, convection cooking, auto cook menus",
        warranty: "1 Year", Stock: 12
    },

    {
        id: 42, name: "Luxury Fabric Sofa", category: "Furniture",
        image: sofa, originalprice: 39999, price: 27999, rating: 4.7, discount: 30,
        description: "Enhance your living room with this stylish and comfortable sofa. Its premium upholstery and spacious seating create a relaxing atmosphere.",
        specification: "3-seater sofa, premium fabric upholstery, wooden frame, foam cushions",
        warranty: "1 Year", Stock: 8
    },

    {
        id: 43, name: "Traditional Silk Saree", category: "Fashion",
        image: saree1, originalprice: 4999, price: 2999, rating: 4.6, discount: 40,
        description: "Celebrate traditional elegance with this beautiful silk saree featuring intricate patterns and a graceful golden zari border.",
        specification: "Silk blend fabric, golden zari border, 6.3 metres including blouse piece",
        warranty: "No Warranty", Stock: 25
    },

    {
        id: 44, name: "Glossy Nail Polish", category: "Beauty",
        image: nailPolish, originalprice: 399, price: 199, rating: 4.3, discount: 50,
        description: "Add a vibrant touch to your nails with this richly coloured nail polish featuring a smooth application and glossy finish.",
        specification: "10ml, glossy finish, quick-drying formula, applicator brush",
        warranty: "No Warranty", Stock: 50
    },

    {
        id: 45, name: "750W Mixer Grinder", category: "Appliances",
        image: MixerGrinder, originalprice: 5999, price: 3599, rating: 4.5, discount: 40,
        description: "Simplify your everyday cooking with this powerful mixer grinder designed for efficient grinding, blending and mixing.",
        specification: "750W motor, 3 stainless steel jars, 3 speed settings, overload protection",
        warranty: "2 Years", Stock: 18
    },

    {
        id: 46, name: "Multi-Tier Shoe Rack", category: "Furniture",
        image: shoeRack, originalprice: 3999, price: 2399, rating: 4.3, discount: 40,
        description: "Keep your footwear neatly organized with this spacious shoe rack. Its compact design makes it ideal for entrances and bedrooms.",
        specification: "Multi-tier storage, engineered wood, compact design, easy assembly",
        warranty: "1 Year", Stock: 20
    },
    {
        id: 47, name: "Hydrating Gel Moisturiser", category: "Beauty",
        image: gelMoisturiser, originalprice: 599, price: 359, rating: 4.5, discount: 40,
        description: "Refresh your skin with this lightweight gel moisturiser. Its non-greasy texture absorbs easily and provides everyday hydration.",
        specification: "100g, gel-based formula, lightweight texture, daily use",
        warranty: "No Warranty", Stock: 35
    },

    {
        id: 48, name: "Elegant Designer Silk Saree", category: "Fashion",
        image: saree2, originalprice: 3999, price: 1999, rating: 4.7, discount: 50,
        description: "Elevate your traditional look with this beautifully designed silk saree. Perfect for weddings, festivals and family celebrations.",
        specification: "Silk blend fabric, decorative zari border, 6.3 metres including blouse piece",
        warranty: "No Warranty", Stock: 22
    },

    {
        id: 49, name: "Modern Wooden Wardrobe", category: "Furniture",
        image: wardrope, originalprice: 29999, price: 17999, rating: 4.5, discount: 40,
        description: "Keep your clothes and accessories neatly organized with this spacious wooden wardrobe featuring a stylish finish and practical storage compartments.",
        specification: "Engineered wood, multiple shelves, hanging compartment, polished finish",
        warranty: "1 Year", Stock: 10
    },

    {
        id: 50, name: "Professional Eyeshadow Palette", category: "Beauty",
        image: eyeshadow, originalprice: 1499, price: 899, rating: 4.6, discount: 40,
        description: "Create beautiful makeup looks with this versatile eyeshadow palette featuring a combination of matte and shimmer shades.",
        specification: "15 colour shades, matte and shimmer finish, compact palette with mirror",
        warranty: "No Warranty", Stock: 30
    },
]
export default products;