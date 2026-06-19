function isPalindrome(input: string): boolean {
  const sanitized = input.toLowerCase().replace(/[^a-z0-9]/g, '');
  return sanitized === sanitized.split('').reverse().join('');
}

const input = "vasanthu";

console.log(`"${input}" ${isPalindrome(input) ? 'is' : 'is not'} a palindrome.`);
