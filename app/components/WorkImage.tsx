"use client"; // クリックに反応する部品なので、ブラウザで動かす印を付ける

import Image from "next/image";
import { useRef } from "react";

type Props = {
  src: string; // カードに出す写真
  fullSrc: string; // 拡大したときに出す写真（サイト全体のスクショ）
  title: string; // 作品名（写真の説明文に使う）
};

// 作品の写真。クリックすると、画面の上に拡大表示の窓（dialog）が開く
export default function WorkImage({ src, fullSrc, title }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // 窓を開く。showModal() で開くと、後ろが暗くなり、Esc キーで閉じられる
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // 写真の外（暗い部分）をクリックしたときだけ閉じる
  // 暗い部分をクリックすると、dialog そのものがクリックされたことになる
  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        className="work-thumb"
        onClick={open}
        aria-label={`${title}の画面を拡大して見る`}
      >
        <Image
          src={src}
          alt={`${title}の画面`}
          width={800}
          height={1500}
          className="work-image"
        />
        <span className="work-thumb-hint">🔍 クリックで拡大</span>
      </button>

      <dialog
        ref={dialogRef}
        className="work-dialog"
        onClick={closeOnBackdrop}
        aria-label={`${title}の画面`}
      >
        <div className="work-dialog-bar">
          <button type="button" className="work-dialog-close" onClick={close}>
            <span className="close-pc">✕ 閉じる</span>
            <span className="close-sp">← 戻る</span>
          </button>
        </div>
        <div className="work-dialog-scroll">
          <Image
            src={fullSrc}
            alt={`${title}の画面全体`}
            width={800}
            height={1500}
            className="work-dialog-image"
          />
        </div>
      </dialog>
    </>
  );
}
