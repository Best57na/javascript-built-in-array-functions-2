const isPalindrome = (string) => {
	const s = string.trim();
	const reversed = s.split('').reverse().join('');
	return s === reversed ? true : false
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false