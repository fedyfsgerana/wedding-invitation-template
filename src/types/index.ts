export type Person = {
    nickname: string;
    fullName: string;
    childOrder: string;
    father: string;
    mother: string;
    instagram?: string;
    photo: string;
};

export type Couple = {
    groom: Person;
    bride: Person;
    order: "groom-first" | "bride-first";
};

export type WeddingEvent = {
    id: string;
    title: string;
    start: string;
    end?: string;
    venue: string;
    address: string;
    mapsUrl: string;
    wazeUrl: string;
    mapEmbedUrl: string;
};

export type AgendaItem = {
    time: string;
    title: string;
    description?: string;
};

export type LoveStoryItem = {
    title?: string;
    date: string;
    story: string;
    photo?: string;
};

export type GalleryImage = {
    src: string;
    alt: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    holder: string;
};

export type GiftInfo = {
    accounts: BankAccount[];
    shippingAddress?: {
        recipient: string;
        address: string;
    };
};

export type Quote = {
    text: string;
    source: string;
};

export type SiteMeta = {
    title: string;
    description: string;
    initials: string;
    timezoneLabel: string;
    music: string;
    musicStartSeconds?: number;
    coverImage: string;
    heroImage?: string;
    coverGreeting: string;
    coverButtonLabel: string;
    openingGreeting?: string;
    closingGreeting?: string;
    heroCaption?: string;
    heroLocation?: string;
};

export type WeddingData = {
    site: SiteMeta;
    couple: Couple;
    quote?: Quote;
    loveStory: LoveStoryItem[];
    events: WeddingEvent[];
    agenda: AgendaItem[];
    gallery: GalleryImage[];
    gift: GiftInfo;
};

export type Attendance = "hadir" | "tidak_hadir" | "ragu";

export type Guest = {
    id: string;
    name: string;
    slug: string;
    quota: number;
    sent: boolean;
    createdAt: string;
};

export type Wish = {
    id: string;
    name: string;
    message: string;
    attendance: Attendance;
    guestCount: number;
    timestamp: string;
};
