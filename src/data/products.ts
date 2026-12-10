export type ProductImage = { src: string; alt?: string };
export type Product = {
  id: string;
  name: string;
  category: string;
  metal: string;
  purity: string;
  occasion: string;
  image: string;
  gallery?: ProductImage[];
  weight?: string;
  gemstoneDetails?: string;
  gender?: string;
  tag?: string;
  description: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
};
export const products: Product[] = [
{id:"p1",name:"The Noor Diamond Necklace",category:"Diamond",metal:"18K White Gold",purity:"18K",occasion:"Celebration",image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",description:"A luminous diamond necklace designed for moments that deserve to be remembered."},
{id:"p2",name:"Aaranya Gold Jhumkas",category:"Gold",metal:"22K Yellow Gold",purity:"22K",occasion:"Wedding",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",description:"Intricately detailed jhumkas inspired by the poetry of Indian craftsmanship."},
{id:"p3",name:"Meher Solitaire Ring",category:"Diamond",metal:"18K White Gold",purity:"18K",occasion:"Engagement",image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",description:"A timeless solitaire silhouette with a graceful, contemporary setting."},
{id:"p4",name:"Gulabi Heritage Bangles",category:"Gold",metal:"22K Yellow Gold",purity:"22K",occasion:"Wedding",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85",description:"A pair of heirloom-inspired bangles with delicate ornamental detailing."},
{id:"p5",name:"Saanjh Silver Pendant",category:"Silver",metal:"925 Sterling Silver",purity:"925",occasion:"Everyday",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",description:"An understated pendant made to bring a little radiance to everyday rituals."},
{id:"p6",name:"Aadhya Bridal Choker",category:"Bridal",metal:"22K Yellow Gold",purity:"22K",occasion:"Bridal",image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",description:"A statement bridal choker celebrating the richness of Indian wedding adornment."},
{id:"p7",name:"Vira Men's Kada",category:"Men's",metal:"22K Yellow Gold",purity:"22K",occasion:"Celebration",image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",description:"A confident, clean-lined kada with a quietly distinctive finish."},
{id:"p8",name:"Ira Pearl Drop Earrings",category:"Diamond",metal:"18K Yellow Gold",purity:"18K",occasion:"Everyday",image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",description:"Soft pearls meet delicate gold for an elegant day-to-evening accent."}
,{id:"p9",name:"Ruhani Diamond Earrings",category:"Diamond",metal:"18K White Gold",purity:"18K",occasion:"Celebration",image:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85",description:"Elegant diamond earrings with a refined sparkle for celebrations and evening wear."}
];
