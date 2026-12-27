import sendRequest from "./HTTPhandler";
export default async function fetchItems<T>(path: string) {
    const result = await sendRequest<T[]>({
        url: path,
        method: "GET"
    });

    return result;
}