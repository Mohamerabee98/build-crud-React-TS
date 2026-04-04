/**
 * Slices a text string to a maximum length and adds ellipsis if exceeded.
 *
 * @param {string} txt - The input text to be sliced.
 * @param {number} [max=50] - The maximum allowed length of the text.
 * @returns {string} The sliced text with "..." if it exceeds the max length, otherwise the original text.
 */

export function textSlicer(txt : string , max : number = 50) {
    if(txt.length >= max) return `${txt.slice(0 , max)} ...`

    return txt
}