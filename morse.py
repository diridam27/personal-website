#!/usr/bin/env python3
import sys
import wave
import math
import struct

MORSE = {
    'A': '.-', 'B': '-...', 'C': '-.-.',
    'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..',
    'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---',
    'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-',
    'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..',
    '9': '----.',
    '.': '.-.-.-', ',': '--..--', ':': '---...',
    '?': '..--..', '-': '-....-', '/': '-..-.'
}

RATE = 44100
UNIT = 0.1
FREQ = 700

audio = []

def silence(duration):
    audio.extend([0] * int(RATE * duration))

def tone(duration):
    n = int(RATE * duration)
    audio.extend([
        int(12000 * math.sin(2 * math.pi * FREQ * i / RATE))
        for i in range(n)
    ])

text = sys.stdin.read().upper()

for word in text.split():
    for char in word:
        code = MORSE.get(char)
        if not code:
            continue

        for symbol in code:
            tone(UNIT if symbol == '.' else UNIT * 3)
            silence(UNIT)

        silence(UNIT * 2)

    silence(UNIT * 4)

with wave.open('/tmp/morse.wav', 'w') as f:
    f.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
    f.writeframes(b''.join(struct.pack('<h', x) for x in audio))

print("Playing Morse transmission...", file=sys.stderr)

import subprocess
subprocess.run(['aplay', '-q', '/tmp/morse.wav'])
