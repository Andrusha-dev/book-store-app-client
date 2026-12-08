//ФУНКЦІЇ-ПРЕПРОЦЕССОРИ (ДЛЯ ЗАСТОСУВАННЯ В СХЕМАХ ВАЛІДАЦІЇ)
// Допоміжна функція для перетворення одиночних значень в масив перед валідацією.
export const arrayPreprocess = (val: string | string[] | undefined): string[] | undefined => {
    if (val === undefined) return undefined;

    const stringArray: string[] = Array.isArray(val) ? val : [val];
    return stringArray;
};