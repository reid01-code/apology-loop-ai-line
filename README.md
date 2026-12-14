# apology-loop-ai-line

One original funny line about daily life with AI assistants, under 140 characters: the apology loop where the assistant says sorry so politely that you start apologizing back, and nothing gets done, beautifully. Running the program validates the line's shape (140-character cap, both sides of the apology loop named), writes it to `entry.txt` inside the output directory, reads it back to confirm it matches byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
