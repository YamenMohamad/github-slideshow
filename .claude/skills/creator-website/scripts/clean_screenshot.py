"""Clean an Instagram screenshot for use on a website.

Usage:
  python3 clean_screenshot.py IN.png OUT.jpg --crop TOP BOTTOM \
      [--caption Y0 Y1 X0 X1] [--patch Y0 Y1 X0 X1 SRCX0] ... [--width 1000]

Coordinates are in the screenshot's own pixels (iPhone screenshots are 1290 wide).
--caption  box around the white caption text; letters inside it are detected and inpainted.
--patch    rectangle to overwrite with the same-height rectangle starting at SRCX0
           (for chat bubbles, avatars, mute icons on plain floor/wall).
--crop     keep rows TOP..BOTTOM (drop the status bar, account row and like bar).
Always inspect the result; if the caption sat on the body, cover it with a design element instead.
"""
import argparse
import cv2
import numpy as np


def letters(hsv):
    keep = np.zeros(hsv.shape[:2], np.uint8)
    for v_min, s_max, area_max in [(205, 45, 2500), (238, 28, 4000)]:
        w = ((hsv[..., 2] > v_min) & (hsv[..., 1] < s_max)).astype(np.uint8)
        n, lab, st, _ = cv2.connectedComponentsWithStats(w, 8)
        for i in range(1, n):
            _, _, _, h, a = st[i]
            if h <= 60 and 3 < a < area_max:
                keep[lab == i] = 255
    return keep


def caption_mask(im, y0, y1, x0, x1):
    hsv = cv2.cvtColor(im[y0:y1, x0:x1], cv2.COLOR_BGR2HSV)
    L = letters(hsv)
    k = cv2.dilate(L, np.ones((7, 7), np.uint8))
    near = cv2.dilate(L, np.ones((13, 13), np.uint8)) > 0
    dark = ((hsv[..., 2] < 110) & near).astype(np.uint8) * 255
    k = np.maximum(k, cv2.dilate(dark, np.ones((3, 3), np.uint8)))
    m = np.zeros(im.shape[:2], np.uint8)
    m[y0:y1, x0:x1] = k
    return m


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("dst")
    p.add_argument("--crop", nargs=2, type=int, required=True)
    p.add_argument("--caption", nargs=4, type=int, action="append", default=[])
    p.add_argument("--patch", nargs=5, type=int, action="append", default=[])
    p.add_argument("--width", type=int, default=1000)
    a = p.parse_args()

    im = cv2.imread(a.src)
    for y0, y1, x0, x1 in a.caption:
        im = cv2.inpaint(im, caption_mask(im, y0, y1, x0, x1), 4, cv2.INPAINT_NS)
    for y0, y1, x0, x1, sx in a.patch:
        im[y0:y1, x0:x1] = im[y0:y1, sx:sx + (x1 - x0)].copy()
    im = im[a.crop[0]:a.crop[1]]
    h = int(im.shape[0] * a.width / im.shape[1])
    im = cv2.resize(im, (a.width, h), interpolation=cv2.INTER_AREA)
    cv2.imwrite(a.dst, im, [cv2.IMWRITE_JPEG_QUALITY, 85])
    print(a.dst, im.shape[1], "x", im.shape[0])


if __name__ == "__main__":
    main()
