export default function calcLimitedSize(srcHeight: number, srcWidth: number, limit: number): [height: number, width: number] {
    var width: number;
    var height: number;

    if (srcHeight > srcWidth) {
        height = Math.min(srcHeight, limit);
        width = height * srcWidth / srcHeight;
    } else {
        width = Math.min(srcWidth, limit);
        height = width * srcHeight / srcWidth;
    }

    return [height, width];
}