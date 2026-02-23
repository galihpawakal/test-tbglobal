<?php
function groupAnagrams(array $words): array
{
    if (empty($words)) {
        throw new InvalidArgumentException('Input array cannot be empty.');
    }

    $groups = [];

    foreach ($words as $word) {
        if (!is_string($word)) {
            throw new InvalidArgumentException('All elements must be strings.');
        }

        $chars = str_split($word);
        sort($chars);
        $key = implode('', $chars);

        if (!isset($groups[$key])) {
            $groups[$key] = [];
        }

        $groups[$key][] = $word;
    }

    return array_values($groups);
}

$input = ["listen", "silent", "enlist", "google", "gooleg", "abc", "cab"];

$result = groupAnagrams($input);

echo "Input:\n";
print_r($input);

echo "\nGrouped Anagrams:\n";
print_r($result);