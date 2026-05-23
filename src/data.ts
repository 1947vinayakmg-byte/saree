/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Saree, Review } from './types';

export const SAREES: Saree[] = [
  {
    id: "s1",
    name: "Madhurya Gold-Brocade Kanchipuram Silk Saree",
    category: "kanchipuram",
    fabric: "Pure Mulberry Kanchipuram Silk",
    price: 48500,
    originalPrice: 55000,
    rating: 4.9,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "An absolute masterpiece of handloom weaving. This bridal crimson and emerald Kanchipuram silk saree is woven with authentic 2-ply pure mulberry silk and heavy gold zari. The body is adorned with intricate 'kamalam' (lotus) motifs, while the border boasts a traditional temple dome pattern.",
    color: "Crimson Red & Emerald Green",
    borderType: "Exquisite Korvai Broad Temple Gold Zari Border",
    blouseIncluded: true,
    length: "5.5 meters + 0.8 meters unstitched contrasting blouse piece",
    weavingTime: "24 days of dedicated handloom weaving by master weavers",
    zariType: "Pure silver thread dipped in 24k gold (Pure Gold Zari)",
    care: "Dry Clean Only. Keep wrapped in smooth cotton cloth.",
    sku: "KP-MD-GB-01",
    isBestSeller: true,
    isNewArrival: false,
    handloom: true
  },
  {
    id: "s2",
    name: "Varanasi Royal Brocade Banarasi Silk Saree",
    category: "banarasi",
    fabric: "Ethereal Pure Katan Silk",
    price: 36200,
    originalPrice: 42000,
    rating: 4.8,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "Crafted in the ancient looms of Benares, this royal blue silk saree is an ode to traditional Persian-influenced aesthetic. It features exquisite sona-rupa (gold and silver) zari kadwa work depicting flowering vines. It has a heavy floral pallu reflecting the architectural styles of vintage durbars.",
    color: "Imperial Royal Blue & Gold",
    borderType: "Thick Floral Vine Brocade Shikargah Border",
    blouseIncluded: true,
    length: "5.6 meters + 0.75 meters blue plain blouse with border",
    weavingTime: "18 days of master artisan craftsmanship",
    zariType: "Premium Tested Sona-Rupa Silver & Gold Zari",
    care: "Dry Clean Only",
    sku: "BN-VN-RB-02",
    isBestSeller: false,
    isNewArrival: true,
    handloom: true
  },
  {
    id: "s3",
    name: "Siri Heritage Kasuti Ilkal Silk Saree",
    category: "ilkal",
    fabric: "Traditional Ilkal Cotton-Silk Blend",
    price: 12500,
    originalPrice: 15000,
    rating: 4.7,
    reviewsCount: 16,
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "Hailing from northern Karnataka, this authentic Ilkal saree features a beautiful checks body in mustard gold, contrasted with the signature cherry-red 'tope teni' pallu. Hand-embroidered with classic Kasuti motifs (chariots and peacocks) by specialized women weavers.",
    color: "Mustard Gold & Temple Red",
    borderType: "Chikki Paras Traditional Red Tapestry Border",
    blouseIncluded: true,
    length: "6.2 meters including authentic running blouse",
    weavingTime: "8 days of hand weaving & hand embroidery",
    zariType: "Eco-friendly Cotton-Silk blend with fine zari accents",
    care: "Mild Handwash or Dry Clean",
    sku: "IL-HK-MK-03",
    isBestSeller: true,
    isNewArrival: false,
    handloom: true
  },
  {
    id: "s4",
    name: "Vaikunta Royal Mysore Silk Saree",
    category: "mysore",
    fabric: "100% Pure Crepe Mysore Silk",
    price: 19800,
    originalPrice: 24000,
    rating: 4.9,
    reviewsCount: 42,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "The pride of Mysore. Soft, buttery crepe silk dyed in deep emerald green, bordered with pure silver-plated zari threads. Known for its graceful fall, minimalist elegance, and legendary lighter weight without sacrificing the rich silk luster.",
    color: "Deep Forest Green & Golden Orange",
    borderType: "Minimalist Dual Golden Stripe Zari Kaddi Border",
    blouseIncluded: true,
    length: "5.5 meters + 0.8 meters plain green unstitched blouse",
    weavingTime: "5 days of precision loom weaving",
    zariType: "KSIC Authentic Standard tested 24k gold-plated silver thread",
    care: "Dry Clean Only",
    sku: "MS-VK-RM-04",
    isBestSeller: true,
    isNewArrival: false,
    handloom: false
  },
  {
    id: "s5",
    name: "Mangalya Red Wedding Muhurtham Saree",
    category: "wedding",
    fabric: "Heavy Kanchipuram Brocade",
    price: 64200,
    originalPrice: 75000,
    rating: 5.0,
    reviewsCount: 51,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "Designed specifically for the bride's most sacred moments, this heavy bridal red saree depicts the scenic wedding procession (Baraat and Doli motifs) meticulously woven into the thick gold pallu. The entire body features small golden mango patterns.",
    color: "Garnet Bridal Red & Rich Gold",
    borderType: "Heavy Doli Procession Traditional Zari Border",
    blouseIncluded: true,
    length: "5.5 meters + 0.9 meters rich woven bridal red blouse",
    weavingTime: "32 days of exceptional dual-weaver synchronization",
    zariType: "Special Certified Heritage Gold & Silver Zari",
    care: "Dry Clean Only. Wrapped in breathable muslin.",
    sku: "WD-MG-RW-05",
    isBestSeller: true,
    isNewArrival: true,
    handloom: true
  },
  {
    id: "s6",
    name: "Komal Blossom Hand-Painted Organza Saree",
    category: "organza",
    fabric: "Pure Sheer Organza Silk",
    price: 15400,
    originalPrice: 18000,
    rating: 4.6,
    reviewsCount: 14,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "An airy, modern aesthetic designed for festive morning brunches and intimate gatherings. Translucent pastel blush pink organza fabric hand-painted with delicate cherry blossom stems, detailed with fine gold Gota Patti outline work.",
    color: "Blush Pink & Gilded Gold",
    borderType: "Scalloped Pearl and Gota Patti Handcrafted Border",
    blouseIncluded: true,
    length: "5.5 meters + 0.82 meters fancy silk blouse fabric",
    weavingTime: "10 days of precision painting and embroidery",
    zariType: "Finely woven light metallic Gota Patti threads",
    care: "Dry Clean Only",
    sku: "OZ-KL-BO-06",
    isBestSeller: false,
    isNewArrival: true,
    handloom: false
  },
  {
    id: "s7",
    name: "Ratnavali Kashi Shalu Brocade Saree",
    category: "banarasi",
    fabric: "Vintage pure Tanchoi Banarasi Silk",
    price: 42000,
    originalPrice: 48000,
    rating: 4.9,
    reviewsCount: 22,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "Woven in the premium Tanchoi style of Banaras where the design is embedded right into the fabric weave utilizing multi-colored weft threads. The design features a delicate golden trellis framework locking in small detailed ruby and topaz colored paisleys.",
    color: "Rich Wine Maroon & Gold Brocade",
    borderType: "Maha-Jal Floral Golden Vines Border",
    blouseIncluded: true,
    length: "5.5 meters + 0.8 meters Tanchoi woven wine blouse",
    weavingTime: "21 days of complex weft-weave orchestration",
    zariType: "Antique Golden Silver Brocade",
    care: "Dry Clean Only",
    sku: "BN-RV-KS-07",
    isBestSeller: false,
    isNewArrival: false,
    handloom: true
  },
  {
    id: "s8",
    name: "Swarnanjali Ivory Heritage Kanchipuram Saree",
    category: "kanchipuram",
    fabric: "Premium Heavyweight Korvai Silk",
    price: 52000,
    originalPrice: 60000,
    rating: 4.9,
    reviewsCount: 31,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&h=1000&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&h=1000&q=80"
    ],
    description: "An incredibly elegant ivory white body woven with contrasting rich vermillion red borders. This saree is dedicated to traditional classical dancers and purists. Woven in the prestigious traditional triple-shuttle Korvai format.",
    color: "Ivory White & Vermillion Red",
    borderType: "Grand Temple Borders in Bright Vermillion and Heavy Gold",
    blouseIncluded: true,
    length: "5.5 meters + 0.85 meters contrasting vermillion blouse",
    weavingTime: "26 days of arduous handloom weaving",
    zariType: "Pure silver zari dipped on real yellow gold",
    care: "Dry Clean Only",
    sku: "KP-SJ-IH-08",
    isBestSeller: true,
    isNewArrival: true,
    handloom: true
  }
];

export const CATEGORIES = [
  { id: "all", name: "All Heritage Sarees" },
  { id: "kanchipuram", name: "Kanchipuram Silk" },
  { id: "banarasi", name: "Banarasi Silk" },
  { id: "ilkal", name: "Ilkal & Kasuti" },
  { id: "mysore", name: "Mysore Crepe Silk" },
  { id: "wedding", name: "Bridal Muhurtham" },
  { id: "organza", name: "Festive Organza" }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Dr. Arundhathi Hegde",
    location: "Bangalore, KA",
    comment: "The Kanchipuram silk saree I ordered for my daughter's wedding surpassed all expectations! The weight of the silk and the purity of the gold zari are absolutely authenticated. It feels exactly like the premium sarees passed down by my grandmother. Swarnam Silks is keeping the heritage truly alive.",
    rating: 5,
    verified: true
  },
  {
    id: "t2",
    name: "Priya Sundaram",
    location: "Chennai, TN",
    comment: "My hunt for a authentic heavy Korvai Kanchi saree ended here. Fantastic service and fast standard shipping across state borders securely. The customer support even sent me video closeups of the borders over WhatsApp before shipping! Extremely satisfactory.",
    rating: 5,
    verified: true
  },
  {
    id: "t3",
    name: "Meera Deshpande",
    location: "Mumbai, MH",
    comment: "Highly impressed with their Ilkal Kasuti saree. The cotton blend texture is highly comfortable for summer festivals but the broad silk border and intricate peacock embroidery make it feel incredibly regal. Will definitely buy more.",
    rating: 4.8,
    verified: true
  }
];

export const SHOWROOMS = [
  {
    city: "Chennai Flagship Store",
    address: "72, South Usman Road, T. Nagar, Chennai - 600017",
    phone: "+91 44 2434 8899",
    hours: "10:00 AM - 9:00 PM (open daily)",
    mapsSnippet: "T. Nagar Shopping Zone"
  },
  {
    city: "Bangalore Heritage Lounge",
    address: "118, Commercial Street, Tasker Town, Shivaji Nagar, Bengaluru - 560001",
    phone: "+91 80 4113 7722",
    hours: "10:30 AM - 8:30 PM (open daily)",
    mapsSnippet: "Commercial Street Zone"
  },
  {
    city: "Kanchipuram Handloom Centre",
    address: "45, East Sannadhi Street (Opp. Kamakshi Amman Temple), Kanchipuram - 631502",
    phone: "+91 44 2722 1100",
    hours: "9:30 AM - 8:30 PM (closed on Mondays)",
    mapsSnippet: "Amman Temple Outer Ring"
  }
];

export const INSTAGRAM_PHOTOS = [
  {
    id: "i1",
    url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "1.2k"
  },
  {
    id: "i2",
    url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "940"
  },
  {
    id: "i3",
    url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "2.1k"
  },
  {
    id: "i4",
    url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "1.5k"
  },
  {
    id: "i5",
    url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "1.8k"
  },
  {
    id: "i6",
    url: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=400&h=400&q=80",
    likes: "870"
  }
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: "r1",
    userName: "Sujatha K.",
    rating: 5,
    date: "2026-05-12",
    comment: "This is a real collector's jewel. The gold plating of the zari has that gorgeous authentic muted copper-gold luster instead of fake yellow synthetic threads. Heavy korvai border joins are masterfully done.",
    verified: true
  },
  {
    id: "r2",
    userName: "Nalini Krishnan",
    rating: 4.8,
    date: "2026-04-29",
    comment: "Draped beautifully for my son's housewarming. Everyone commented on the richness of the wine maroon color. Soft texture yet holds the pleats immaculately. Highly recommended!",
    verified: true
  },
  {
    id: "r3",
    userName: "Ananya Desiraju",
    rating: 4.5,
    date: "2026-05-01",
    comment: "A beautiful fusion of art and fashion. Shipping was fast indeed, arrived in 3 working days with exquisite premium wooden gift-box packaging. Thank you Swarnam team.",
    verified: true
  }
];
