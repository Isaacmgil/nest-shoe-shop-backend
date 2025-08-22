import * as bcrypt from 'bcrypt';

interface SeedProduct {
    description: string;
    images: string[];
    stock: number;
    price: number;
    sizes: ValidSizes[];
    slug: string;
    tags: string[];
    title: string;
    type: ValidTypes;
    gender: 'men' | 'women' | 'kid' | 'unisex'
}

type ValidSizes = '35' | '36' | '37' | '38' | '39' | '40' | '41' | '42' | '43' | '44';
type ValidTypes = 'lifestyle' | 'classics' | 'running' | 'street';

interface SeedUser {
    email: string;
    fullName: string;
    password: string;
    roles: string[];
}


interface SeedData {
    users: SeedUser[];
    products: SeedProduct[];
}


export const initialData: SeedData = {

    users: [
        {
            email: 'isadmin@google.com',
            fullName: 'Admin',
            password: bcrypt.hashSync('Abc123', 10),
            roles: ['admin']
        },
        {
            email: 'isaac@google.com',
            fullName: 'Test Isaac',
            password: bcrypt.hashSync('Abc123', 10),
            roles: ['user', 'super']
        }
    ],

    products: [
        {
            description: "Comfortable, durable, and timeless. They're number 1 for a reason. Classic '80s construction combines with bold, soft leather details for a style that makes a statement on the court and on the street.",
            images: [
                'AIR+FORCE+1+07+1.jpg',
                'AIR+FORCE+1+07+2.jpg',
                'AIR+FORCE+1+07+3.jpg',
                'AIR+FORCE+1+07+4.jpg',
                'AIR+FORCE+1+07+5.jpg',
                'AIR+FORCE+1+07+6.jpg',
                'AIR+FORCE+1+07+7.jpg',
            ],
            stock: 24,
            price: 65,
            sizes: ['35', '36', '37', '39', '42', '44'],
            slug: "air_force_one_classic",
            type: 'classics',
            tags: ['AF1 Classic'],
            title: "Nike Air Force 1 '07",
            gender: 'men'
        },

        {
            description: "Inspired by the original low-top sneaker, the Nike Killshot 2 updates the upper with a variety of textured leathers for a fresh look. From soft suedes to smooth leathers with the perfect sheen, they boast a court-topping attitude with a modern twist. To prove you're on top, the rubber outsole adds the finishing touch.",
            images: [
                'KILLSHOT+2+LEATHER+1.jpg',
                'KILLSHOT+2+LEATHER+2.jpg',
                'KILLSHOT+2+LEATHER+3.jpg',
                'KILLSHOT+2+LEATHER+4.jpg',
                'KILLSHOT+2+LEATHER+5.jpg',
                'KILLSHOT+2+LEATHER+6.jpg',
                'KILLSHOT+2+LEATHER+7.jpg',
            ],
            stock: 20,
            price: 95,
            sizes: ['39', '40', '42', '44'],
            slug: "kill_shot",
            type: 'lifestyle',
            tags: ['Killshot 2'],
            title: "Nike Killshot 2 Leather",
            gender: 'men'
        },

        {
            description: "Enhanced with premium leather, these Air Max 90s stay true to their running roots with the iconic waffle outsole and textured details for a classic '90s look. Visible cushioning with an easy-to-match colorway adds comfort to your run.",
            images: [
                'AIR+MAX+90+PRM+1.jpg',
                'AIR+MAX+90+PRM+2.jpg',
                'AIR+MAX+90+PRM+3.jpg',
                'AIR+MAX+90+PRM+4.jpg',
                'AIR+MAX+90+PRM+5.jpg',
                'AIR+MAX+90+PRM+6.jpg',
                'AIR+MAX+90+PRM+7.jpg',
            ],
            stock: 14,
            price: 145,
            sizes: ['40', '42', '44'],
            slug: "air_max",
            type: 'lifestyle',
            tags: ['AirMax 90'],
            title: "Nike Air Max 90 Premium",
            gender: 'men'
        },

        {
            description: "Give your best with these special-edition AJ1s. Velvety nubuck leather collides with sleek full-grain leather for a luxurious upper steeped in Jordan heritage. And the Wings logo? We dipped it in black for a subtle touch of distinction.",
            images: [
                'AIR+JORDAN+1+LOW+SE+1.jpg',
                'AIR+JORDAN+1+LOW+SE+2.jpg',
                'AIR+JORDAN+1+LOW+SE+3.jpg',
                'AIR+JORDAN+1+LOW+SE+4.jpg',
                'AIR+JORDAN+1+LOW+SE+5.jpg',
                'AIR+JORDAN+1+LOW+SE+6.jpg',
                'AIR+JORDAN+1+LOW+SE+7.jpg',
            ],
            stock: 34,
            price: 130,
            sizes: ['38', '39', '40', '41', '43', '42', '44'],
            slug: "air_jordan_se",
            type: 'lifestyle',
            tags: ['Air Jordan 1'],
            title: "Air Jordan 1 Low SE",
            gender: 'men'
        },

        {
            description: "The Air Jordan 1 Mid sneakers bring all-court style and premium comfort to an iconic look. The Air-Sole unit cushions your game on the court, and the padded collar offers enhanced support.",
            images: [
                'WMNS+AIR+JORDAN+1+MID+1.jpg',
                'WMNS+AIR+JORDAN+1+MID+2.jpg',
                'WMNS+AIR+JORDAN+1+MID+3.jpg',
                'WMNS+AIR+JORDAN+1+MID+4.jpg',
                'WMNS+AIR+JORDAN+1+MID+5.jpg',
                'WMNS+AIR+JORDAN+1+MID+6.jpg',
                'WMNS+AIR+JORDAN+1+MID+7.jpg',
            ],
            stock: 34,
            price: 130,
            sizes: ['36', '37', '38', '39',],
            slug: "air_jordan_wmns",
            type: 'lifestyle',
            tags: ['Air Jordan 1'],
            title: "Air Jordan 1 Mid",
            gender: 'women'
        },

        {
            description: "Quality craftsmanship with classic style? Expect nothing less from AJ1s. The contrasting colors add a varsity vibe to this special edition, while the shiny patent leather maintains a premium look. Ready to represent MJ's legendary beginnings?",
            images: [
                'AIR+JORDAN+1+MID+SE+1.jpg',
                'AIR+JORDAN+1+MID+SE+2.jpg',
                'AIR+JORDAN+1+MID+SE+3.jpg',
                'AIR+JORDAN+1+MID+SE+4.jpg',
                'AIR+JORDAN+1+MID+SE+5.jpg',
                'AIR+JORDAN+1+MID+SE+6.jpg',
                'AIR+JORDAN+1+MID+SE+7.jpg',
            ],
            stock: 7,
            price: 135,
            sizes: ['40', '41', '43', '42', '44'],
            slug: "air_jordan_mid",
            type: 'lifestyle',
            tags: ['Air Jordan 1'],
            title: "Air Jordan 1 Mid SE",
            gender: 'men'
        },

        {
            description: "You spoke. We listened. Based on your feedback, we refreshed the original Cortez while maintaining the retro charm you know and love. This version includes a wider toe box and firmer side panels so you can wear them comfortably day after day without them becoming deformed. Cortez fans: this one's for you.",
            images: [
                'NIKE+CORTEZ+1.jpg',
                'NIKE+CORTEZ+2.jpg',
                'NIKE+CORTEZ+3.jpg',
                'NIKE+CORTEZ+4.jpg',
                'NIKE+CORTEZ+5.jpg',
                'NIKE+CORTEZ+6.jpg',
                'NIKE+CORTEZ+7.jpg',
            ],
            stock: 27,
            price: 90,
            sizes: ['40', '40', '41', '43', '42', '44'],
            slug: "nike_cortez",
            type: 'lifestyle',
            tags: ['Nike Cortez'],
            title: "Nike Cortez Leather Classic",
            gender: 'men'
        },

        {
            description: "You spoke. We listened. Based on your feedback, we refreshed the original Cortez while maintaining the retro charm you know and love. This version includes a wider toe box and firmer side panels so you can wear them comfortably day after day without them becoming deformed. Cortez fans: this one's for you.",
            images: [
                'NIKE+CORTEZ+BLACK+1.jpg',
                'NIKE+CORTEZ+BLACK+2.jpg',
                'NIKE+CORTEZ+BLACK+3.jpg',
                'NIKE+CORTEZ+BLACK+4.jpg',
                'NIKE+CORTEZ+BLACK+5.jpg',
                'NIKE+CORTEZ+BLACK+6.jpg',
                'NIKE+CORTEZ+BLACK+7.jpg',
            ],
            stock: 13,
            price: 90,
            sizes: ['40', '40', '41', '43', '42', '44'],
            slug: "nike_cortez_black",
            type: 'lifestyle',
            tags: ['Nike Cortez'],
            title: "Nike Cortez Leather Black",
            gender: 'men'
        },

        {
            description: "You spoke. We listened. Based on your feedback, we refreshed the original Cortez while maintaining the retro charm you know and love. This version includes a wider toe box and firmer side panels so you can wear them comfortably day after day without them becoming deformed. Cortez fans: this one's for you.",
            images: [
                'NIKE+CORTEZ+TXT+1.jpg',
                'NIKE+CORTEZ+TXT+2.jpg',
                'NIKE+CORTEZ+TXT+3.jpg',
                'NIKE+CORTEZ+TXT+4.jpg',
                'NIKE+CORTEZ+TXT+5.jpg',
                'NIKE+CORTEZ+TXT+6.jpg',
                'NIKE+CORTEZ+TXT+7.jpg',
            ],
            stock: 7,
            price: 90,
            sizes: ['41', '42', '43', '44'],
            slug: "nike_cortez_textile",
            type: 'lifestyle',
            tags: ['Nike Cortez'],
            title: "Nike Cortez Textile",
            gender: 'men'
        },

        {
            description: "Break these shoes in! The SB Malor was designed for beginner skaters who need a shoe that can withstand long hours of practice to perfect their skills. The suede and canvas overlays make them durable, and the outsole combines a herringbone pattern with the circular pattern of the Air Force 1 to help enhance both grip and movement. Slip them on—the Malor is ready to shred.",
            images: [
                'NIKE+SB+MALOR+1.jpg',
                'NIKE+SB+MALOR+2.jpg',
                'NIKE+SB+MALOR+3.jpg',
                'NIKE+SB+MALOR+4.jpg',
                'NIKE+SB+MALOR+5.jpg',
                'NIKE+SB+MALOR+6.jpg',
                'NIKE+SB+MALOR+7.jpg',
            ],
            stock: 22,
            price: 75,
            sizes: ['38', '39', '40', '40', '41', '43', '42', '44'],
            slug: "nike_malor",
            type: 'lifestyle',
            tags: ['Nike Malor'],
            title: "Nike SB Malor",
            gender: 'men'
        },

        {
            description: "Break these shoes in! The SB Malor was designed for beginner skaters who need a shoe that can withstand long hours of practice to perfect their skills. The suede and canvas overlays make them durable, and the outsole combines a herringbone pattern with the circular pattern of the Air Force 1 to help enhance both grip and movement. Slip them on—the Malor is ready to shred.",
            images: [
                'NIKE+SB+MALORB+BLACK+1.jpg',
                'NIKE+SB+MALORB+BLACK+2.jpg',
                'NIKE+SB+MALORB+BLACK+3.jpg',
                'NIKE+SB+MALORB+BLACK+4.jpg',
                'NIKE+SB+MALORB+BLACK+5.jpg',
                'NIKE+SB+MALORB+BLACK+6.jpg',
                'NIKE+SB+MALORB+BLACK+7.jpg',
            ],
            stock: 13,
            price: 75,
            sizes: ['38', '39', '43', '42', '44'],
            slug: "nike_malor_black",
            type: 'lifestyle',
            tags: ['Nike Malor'],
            title: "Nike SB Malor Black",
            gender: 'men'
        },

        {
            description: "In the 1970s, Nike was the 'new kid on the block.' So new that we were still breaking into the basketball scene and testing prototypes on the feet of our local team. Of course, the design improved over the years, but the name remained. The Nike Blazer Mid '77 Vintage: a classic from the start.",
            images: [
                'BLAZER+MID+77+VNTG+1.jpg',
                'BLAZER+MID+77+VNTG+2.jpg',
                'BLAZER+MID+77+VNTG+3.jpg',
                'BLAZER+MID+77+VNTG+4.jpg',
                'BLAZER+MID+77+VNTG+5.jpg',
                'BLAZER+MID+77+VNTG+6.jpg',
                'BLAZER+MID+77+VNTG+7.jpg',
            ],
            stock: 14,
            price: 105,
            sizes: ['39', '40', '41', '42', '43', '44'],
            slug: "nike_blazer",
            type: 'lifestyle',
            tags: ['Nike Blazer'],
            title: "Nike Blazer Mid '77 Vintage",
            gender: 'men'
        },

        {
            description: "In the 1970s, Nike was the 'new kid on the block.' So new that we were still breaking into the basketball scene and testing prototypes on the feet of our local team. Of course, the design improved over the years, but the name remained. The Nike Blazer Mid '77 Vintage: a classic from the start.",
            images: [
                'BLAZER+MID+77+VNTGB+1.jpg',
                'BLAZER+MID+77+VNTGB+2.jpg',
                'BLAZER+MID+77+VNTGB+3.jpg',
                'BLAZER+MID+77+VNTGB+4.jpg',
                'BLAZER+MID+77+VNTGB+5.jpg',
                'BLAZER+MID+77+VNTGB+6.jpg',
                'BLAZER+MID+77+VNTGB+7.jpg',
            ],
            stock: 8,
            price: 105,
            sizes: ['41', '42', '43', '44'],
            slug: "nike_blazer_black",
            type: 'lifestyle',
            tags: ['Nike Blazer'],
            title: "Nike Blazer Mid '77 Black",
            gender: 'men'
        },

        {
            description: "These low-top sneakers are a minimalist staple. The synthetic leather upper creates a classic look; the stitching and textured Swoosh logo add just the right amount of elevated detail.",
            images: [
                'COURT+SHOT+1.jpg',
                'COURT+SHOT+2.jpg',
                'COURT+SHOT+3.jpg',
                'COURT+SHOT+4.jpg',
                'COURT+SHOT+5.jpg',
                'COURT+SHOT+6.jpg',
                'COURT+SHOT+7.jpg',
            ],
            stock: 12,
            price: 75,
            sizes: ['39', '40', '41', '42', '43', '44'],
            slug: "nike_court_classic",
            type: 'lifestyle',
            tags: ['Nike Court'],
            title: "Nike Court Shot Classic",
            gender: 'men'
        },

        {
            description: "These low-top sneakers are a minimalist staple. The synthetic leather upper creates a classic look; the stitching and textured Swoosh logo add just the right amount of elevated detail.",
            images: [
                'COURT+SHOTBR+1.jpg',
                'COURT+SHOTBR+2.jpg',
                'COURT+SHOTBR+3.jpg',
                'COURT+SHOTBR+4.jpg',
                'COURT+SHOTBR+5.jpg',
                'COURT+SHOTBR+6.jpg',
                'COURT+SHOTBR+7.jpg',
            ],
            stock: 10,
            price: 75,
            sizes: ['42', '43', '44'],
            slug: "nike_court_brown",
            type: 'lifestyle',
            tags: ['Nike Court'],
            title: "Nike Court Shot Brown",
            gender: 'men'
        },

        {
            description: "These low-top sneakers are a minimalist staple. The synthetic leather upper creates a classic look; the stitching and textured Swoosh logo add just the right amount of elevated detail.",
            images: [
                'COURT+SHOTBL+1.jpg',
                'COURT+SHOTBL+2.jpg',
                'COURT+SHOTBL+3.jpg',
                'COURT+SHOTBL+4.jpg',
                'COURT+SHOTBL+5.jpg',
                'COURT+SHOTBL+6.jpg',
                'COURT+SHOTBL+7.jpg',
            ],
            stock: 14,
            price: 75,
            sizes: ['40', '41', '42', '43', '44'],
            slug: "nike_court_lightblue",
            type: 'lifestyle',
            tags: ['Nike Court'],
            title: "Nike Court Shot Lightblue",
            gender: 'men'
        },

        {
            description: "These low-top sneakers are a minimalist staple. The synthetic leather upper creates a classic look; the stitching and textured Swoosh logo add just the right amount of elevated detail.",
            images: [
                'COURT+SHOTR+1.jpg',
                'COURT+SHOTR+2.jpg',
                'COURT+SHOTR+3.jpg',
                'COURT+SHOTR+4.jpg',
                'COURT+SHOTR+5.jpg',
                'COURT+SHOTR+6.jpg',
                'COURT+SHOTR+7.jpg',
            ],
            stock: 6,
            price: 75,
            sizes: ['42', '43', '44'],
            slug: "nike_court_red",
            type: 'lifestyle',
            tags: ['Nike Court'],
            title: "Nike Court Shot Red",
            gender: 'men'
        },

        {
            description: "The Nike Shox Ride 2 is a modern classic, offering excellent responsive cushioning with four support columns under the heel and Max Air technology in the forefoot. The combination of synthetic and leather uppers is soft and durable, while mesh fabric and perforations around the ankle enhance breathability to help keep your feet cool.",
            images: [
                'NIKE+SHOX+RIDE+2+1.jpg',
                'NIKE+SHOX+RIDE+2+2.jpg',
                'NIKE+SHOX+RIDE+2+3.jpg',
                'NIKE+SHOX+RIDE+2+4.jpg',
                'NIKE+SHOX+RIDE+2+5.jpg',
                'NIKE+SHOX+RIDE+2+6.jpg',
                'NIKE+SHOX+RIDE+2+7.jpg',
            ],
            stock: 4,
            price: 180,
            sizes: ['42', '43', '44'],
            slug: "nike_shox",
            type: 'lifestyle',
            tags: ['Nike Shox'],
            title: "Nike Shox Ride 2",
            gender: 'men'
        },

        {
            description: "These Nike Air Max 270s offer style, comfort, and another way to support your team. The Boston Red Sox design is inspired by Air Max icons and your team's colors, giving you a fan favorite you'll wear again and again.",
            images: [
                'AIR+MAX+270+RED+SOX+1.jpg',
                'AIR+MAX+270+RED+SOX+2.jpg',
                'AIR+MAX+270+RED+SOX+3.jpg',
                'AIR+MAX+270+RED+SOX+4.jpg',
                'AIR+MAX+270+RED+SOX+5.jpg',
                'AIR+MAX+270+RED+SOX+6.jpg',
                'AIR+MAX+270+RED+SOX+7.jpg',
            ],
            stock: 12,
            price: 150,
            sizes: ['40', '41', '42', '43', '44'],
            slug: "nike_air_max",
            type: 'lifestyle',
            tags: ['Nike Air Max'],
            title: "Boston Red Sox Nike Air Max 270",
            gender: 'men'
        },

        {
            description: "Perfect to run, perfect to hit the max. This product is made with at least 50% recycled material by weight.",
            images: [
                'W+AIR+ZOOM+PEGASUS+41+1.jpg',
                'W+AIR+ZOOM+PEGASUS+41+2.jpg',
                'W+AIR+ZOOM+PEGASUS+41+3.jpg',
                'W+AIR+ZOOM+PEGASUS+41+4.jpg',
                'W+AIR+ZOOM+PEGASUS+41+5.jpg',
                'W+AIR+ZOOM+PEGASUS+41+6.jpg',
                'W+AIR+ZOOM+PEGASUS+41+7.jpg',
            ],
            stock: 15,
            price: 140,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_pegasus_brown",
            type: 'running',
            tags: ['Nike Pegasus'],
            title: "Nike Pegasus 41 brown",
            gender: 'women'
        },

        {
            description: "Perfect to run, perfect to hit the max. This product is made with at least 50% recycled material by weight.",
            images: [
                'W+AIR+ZOOM+PEGASUS+41W+1.jpg',
                'W+AIR+ZOOM+PEGASUS+41W+2.jpg',
                'W+AIR+ZOOM+PEGASUS+41W+3.jpg',
                'W+AIR+ZOOM+PEGASUS+41W+4.jpg',
                'W+AIR+ZOOM+PEGASUS+41W+5.jpg',
                'W+AIR+ZOOM+PEGASUS+41W+6.jpg',
            ],
            stock: 7,
            price: 140,
            sizes: ['35', '38', '39'],
            slug: "nike_pegasus_white",
            type: 'running',
            tags: ['Nike Pegasus'],
            title: "Nike Pegasus 41 White",
            gender: 'women'
        },

        {
            description: "Perfect to run, perfect to hit the max. This product is made with at least 50% recycled material by weight.",
            images: [
                'W+AIR+ZOOM+PEGASUS+41B+1.jpg',
                'W+AIR+ZOOM+PEGASUS+41B+2.jpg',
                'W+AIR+ZOOM+PEGASUS+41B+3.jpg',
                'W+AIR+ZOOM+PEGASUS+41B+4.jpg',
                'W+AIR+ZOOM+PEGASUS+41B+5.jpg',
                'W+AIR+ZOOM+PEGASUS+41B+6.jpg',
            ],
            stock: 12,
            price: 140,
            sizes: ['36', '37', '38'],
            slug: "nike_pegasus_beige",
            type: 'running',
            tags: ['Nike Pegasus'],
            title: "Nike Pegasus 41 Beige",
            gender: 'women'
        },

        {
            description: "Perfect to run, perfect to hit the max. This product is made with at least 50% recycled material by weight.",
            images: [
                'W+AIR+ZOOM+PEGASUS+41+PRM+1.jpg',
                'W+AIR+ZOOM+PEGASUS+41+PRM+2.jpg',
                'W+AIR+ZOOM+PEGASUS+41+PRM+3.jpg',
                'W+AIR+ZOOM+PEGASUS+41+PRM+4.jpg',
                'W+AIR+ZOOM+PEGASUS+41+PRM+5.jpg',
                'W+AIR+ZOOM+PEGASUS+41+PRM+6.jpg',
            ],
            stock: 23,
            price: 140,
            sizes: ['35', '36', '37', '38'],
            slug: "nike_pegasus_dark",
            type: 'running',
            tags: ['Nike Pegasus'],
            title: "Nike Pegasus 41 Dark",
            gender: 'women'
        },

        {
            description: "The Nike Pacific is inspired by retro styles to give you a new kind of low-top look. The mesh and suede uppers are finished with a debossed Swoosh logo, and the herringbone outsole with flex grooves adds a '70s flair with a twist.",
            images: [
                'W+NIKE+PACIFIC+1.jpg',
                'W+NIKE+PACIFIC+2.jpg',
                'W+NIKE+PACIFIC+3.jpg',
                'W+NIKE+PACIFIC+4.jpg',
                'W+NIKE+PACIFIC+5.jpg',
                'W+NIKE+PACIFIC+6.jpg',
            ],
            stock: 32,
            price: 140,
            sizes: ['35', '36', '37', '38', '39', '40'],
            slug: "nike_pacific_classic",
            type: 'lifestyle',
            tags: ['Nike Pegasus'],
            title: "Nike Pacific Classic",
            gender: 'women'
        },

        {
            description: "The Nike Pacific is inspired by retro styles to give you a new kind of low-top look. The mesh and suede uppers are finished with a debossed Swoosh logo, and the herringbone outsole with flex grooves adds a '70s flair with a twist.",
            images: [
                'W+NIKE+PACIFICP+1.jpg',
                'W+NIKE+PACIFICP+2.jpg',
                'W+NIKE+PACIFICP+3.jpg',
                'W+NIKE+PACIFICP+4.jpg',
                'W+NIKE+PACIFICP+5.jpg',
                'W+NIKE+PACIFICP+6.jpg',
            ],
            stock: 19,
            price: 140,
            sizes: ['35', '36', '37', '38'],
            slug: "nike_pacific_pink",
            type: 'lifestyle',
            tags: ['Nike Pegasus'],
            title: "Nike Pacific Pink",
            gender: 'women'
        },

        {
            description: "The Nike Pacific is inspired by retro styles to give you a new kind of low-top look. The mesh and suede uppers are finished with a debossed Swoosh logo, and the herringbone outsole with flex grooves adds a '70s flair with a twist.",
            images: [
                'W+NIKE+PACIFICW+1.jpg',
                'W+NIKE+PACIFICW+2.jpg',
                'W+NIKE+PACIFICW+3.jpg',
                'W+NIKE+PACIFICW+4.jpg',
                'W+NIKE+PACIFICW+5.jpg',
                'W+NIKE+PACIFICW+6.jpg',
            ],
            stock: 13,
            price: 140,
            sizes: ['35', '36', '37', '38'],
            slug: "nike_pacific_white",
            type: 'lifestyle',
            tags: ['Nike Pegasus'],
            title: "Nike Pacific White",
            gender: 'women'
        },

        {
            description: "The Nike Pacific is inspired by retro styles to give you a new kind of low-top look. The mesh and suede uppers are finished with a debossed Swoosh logo, and the herringbone outsole with flex grooves adds a '70s flair with a twist.",
            images: [
                'W+NIKE+PACIFICWB+1.jpg',
                'W+NIKE+PACIFICWB+2.jpg',
                'W+NIKE+PACIFICWB+3.jpg',
                'W+NIKE+PACIFICWB+4.jpg',
                'W+NIKE+PACIFICWB+5.jpg',
                'W+NIKE+PACIFICWB+6.jpg',
            ],
            stock: 4,
            price: 140,
            sizes: ['37', '38'],
            slug: "nike_pacific_bw",
            type: 'lifestyle',
            tags: ['Nike Pegasus'],
            title: "Nike Pacific BW",
            gender: 'women'
        },

        {
            description: "Made to run, made for you. Perfect for the paviment.",
            images: [
                'W+ZOOMX+VAPORFLY+NEXT+4+1.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+2.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+3.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+4.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+5.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+6.jpg',
            ],
            stock: 9,
            price: 270,
            sizes: ['37', '38', '39', '40'],
            slug: "nike_vaporfly_classic",
            type: 'running',
            tags: ['Nike Vaporfly'],
            title: "Nike Vaporfly 4 Classic",
            gender: 'women'
        },

        {
            description: "Made to run, made for you. Perfect for the paviment.",
            images: [
                'W+ZOOMX+VAPORFLY+NEXT+4BL+1.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4BL+2.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4BL+3.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4BL+4.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4BL+5.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4BL+6.jpg',
            ],
            stock: 5,
            price: 270,
            sizes: ['37', '38', '39', '40'],
            slug: "nike_vaporfly_blue",
            type: 'running',
            tags: ['Nike Vaporfly'],
            title: "Nike Vaporfly 4 Blue",
            gender: 'women'
        },

        {
            description: "Made to run, made for you. Perfect for the paviment.",
            images: [
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+1.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+2.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+3.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+4.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+5.jpg',
                'W+ZOOMX+VAPORFLY+NEXT+4+PROTO+6.jpg',
            ],
            stock: 3,
            price: 270,
            sizes: ['37', '38'],
            slug: "nike_vaporfly_proto",
            type: 'running',
            tags: ['Nike Vaporfly'],
            title: "Nike Vaporfly 4 Proto",
            gender: 'women'
        },

        {
            description: "You can always count on a classic. Varsity-inspired colorways combine with premium materials and plush padding for lasting, game-changing comfort. The possibilities are endless.",
            images: [
                'W+NIKE+DUNK+LOWB+1.jpg',
                'W+NIKE+DUNK+LOWB+2.jpg',
                'W+NIKE+DUNK+LOWB+3.jpg',
                'W+NIKE+DUNK+LOWB+4.jpg',
                'W+NIKE+DUNK+LOWB+5.jpg',
                'W+NIKE+DUNK+LOWB+6.jpg',
            ],
            stock: 23,
            price: 100,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_dunk_low_darkblue",
            type: 'lifestyle',
            tags: ['Nike Dunk Low'],
            title: "Nike Dunk Low Dark Blue",
            gender: 'women'
        },

        {
            description: "You can always count on a classic. Varsity-inspired colorways combine with premium materials and plush padding for lasting, game-changing comfort. The possibilities are endless.",
            images: [
                'WMNS+NIKE+DUNK+LOW+1.jpg',
                'WMNS+NIKE+DUNK+LOW+2.jpg',
                'WMNS+NIKE+DUNK+LOW+3.jpg',
                'WMNS+NIKE+DUNK+LOW+4.jpg',
                'WMNS+NIKE+DUNK+LOW+5.jpg',
                'WMNS+NIKE+DUNK+LOW+6.jpg',
            ],
            stock: 26,
            price: 100,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_dunk_low_green",
            type: 'lifestyle',
            tags: ['Nike Dunk Low'],
            title: "Nike Dunk Low Green",
            gender: 'women'
        },

        {
            description: "You can always count on a classic. Varsity-inspired colorways combine with premium materials and plush padding for lasting, game-changing comfort. The possibilities are endless.",
            images: [
                'WMNS+NIKE+DUNK+LOWT+1.jpg',
                'WMNS+NIKE+DUNK+LOWT+2.jpg',
                'WMNS+NIKE+DUNK+LOWT+3.jpg',
                'WMNS+NIKE+DUNK+LOWT+4.jpg',
                'WMNS+NIKE+DUNK+LOWT+5.jpg',
                'WMNS+NIKE+DUNK+LOWT+6.jpg',
            ],
            stock: 32,
            price: 100,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_dunk_low_t",
            type: 'lifestyle',
            tags: ['Nike Dunk Low'],
            title: "Nike Dunk Low T",
            gender: 'women'
        },

        {
            description: "This winterized version of the V2K adds a GORE-TEX upper to an early 2000s running shoe. For a boost of 2000s energy, the chunky heel provides plenty of cushioning while keeping the fit lightweight.",
            images: [
                'W+NIKE+V2K+RUN+GTX+1.jpg',
                'W+NIKE+V2K+RUN+GTX+2.jpg',
                'W+NIKE+V2K+RUN+GTX+3.jpg',
                'W+NIKE+V2K+RUN+GTX+4.jpg',
                'W+NIKE+V2K+RUN+GTX+5.jpg',
                'W+NIKE+V2K+RUN+GTX+6.jpg',
            ],
            stock: 20,
            price: 120,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_run_gore_tex",
            type: 'running',
            tags: ['Nike V2K'],
            title: "Nike V2K Run GORE-TEX",
            gender: 'women'
        },

        {
            description: "This winterized version of the V2K adds a GORE-TEX upper to an early 2000s running style. For more Y2K energy, its chunky heel provides ample cushioning while keeping the fit lightweight.",
            images: [
                'W+NIKE+V2K+RUN+GTXB+1.jpg',
                'W+NIKE+V2K+RUN+GTXB+2.jpg',
                'W+NIKE+V2K+RUN+GTXB+3.jpg',
                'W+NIKE+V2K+RUN+GTXB+4.jpg',
                'W+NIKE+V2K+RUN+GTXB+5.jpg',
                'W+NIKE+V2K+RUN+GTXB+6.jpg',
            ],
            stock: 10,
            price: 85,
            sizes: ['35', '36', '37', '38', '39'],
            slug: "nike_run_gore_tex_lightblue",
            type: 'running',
            tags: ['Nike V2K'],
            title: "Nike V2K Run GORE-TEX LightBlue",
            gender: 'women'
        },








    ]
}