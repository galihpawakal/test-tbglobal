<?php


declare(strict_types=1);

function isPalindrome(int $number): bool
{
    $stringNumber = (string) $number;
    return $stringNumber === strrev($stringNumber);
}

function findLargestPalindromeProduct(): array
{
    $maxPalindrome = 0;
    $factor1 = 0;
    $factor2 = 0;

    for ($i = 999; $i >= 100; $i--) {
        for ($j = $i; $j >= 100; $j--) {
            $product = $i * $j;

            // Optimization: stop inner loop early
            if ($product <= $maxPalindrome) {
                break;
            }

            if (isPalindrome($product)) {
                $maxPalindrome = $product;
                $factor1 = $i;
                $factor2 = $j;
            }
        }
    }

    return [
        'palindrome' => $maxPalindrome,
        'factor1' => $factor1,
        'factor2' => $factor2,
    ];
}

$result = findLargestPalindromeProduct();

echo "Largest Palindrome: {$result['palindrome']}\n";
echo "Factors: {$result['factor1']} x {$result['factor2']}\n";