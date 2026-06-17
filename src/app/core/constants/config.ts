export class Config {
    public readonly apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5032";
    public readonly imagesKnownHosts = process.env.IMAGES_KNOWN_HOSTS || "";
}

export default new Config();