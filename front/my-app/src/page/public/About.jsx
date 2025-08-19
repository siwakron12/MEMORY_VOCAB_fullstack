import React from "react";

export default function About() {
  return (
    <div>
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center rounded-xl  p-12 backdrop-blur-sm border-2 border-gray-700 shadow-lg">
          <p className="text-white text-3xl  lg:text-5xl my-2">สวัสดีครับ 🤟</p>
        <p className=" text-white text-2xl lg:text-4xl w-full">เว็บนี้คืออะไร |</p>
          <p className="text-white text-xl lg:text-2xl mt-4">
            เว็บไซต์นี้เป็นแพลตฟอร์มช่วยจำคำศัพท์ภาษาอังกฤษ โดยให้ผู้ใช้สามารถ
            บันทึกคำศัพท์ ที่ต้องการเรียนรู้
            และนำกลับมาทบทวนในภายหลังผ่านการพิมพ์ทดสอบ
            เพื่อเช็กว่าจำคำศัพท์นั้นได้หรือไม่
            ช่วยให้การเรียนรู้เป็นระบบและมีประสิทธิภาพมากขึ้น 🚀✨
          </p> <hr  className="w-full mx-4 my-8 border-blue-900"/>
          <p className="text-white text-2xl lg:text-4xl w-full">เเรงจูงใจ |</p>
          <h1 className="text-white text-xl lg:text-2xl">
            เว็บไซต์นี้เกิดจากปัญหาส่วนตัวของผม
            ที่ต้องการทบทวนคำศัพท์ภาษาอังกฤษแต่ไม่อยากใช้วิธีจดโน้ตหรือเขียนแบบเดิม
            ๆ
            ผมจึงสร้างแพลตฟอร์มนี้ขึ้นมาเพื่อช่วยให้การทบทวนคำศัพท์เป็นเรื่องง่ายและสะดวกขึ้น
            โดยสามารถบันทึกคำศัพท์ที่ต้องการเรียนรู้
            และนำกลับมาทดสอบผ่านการพิมพ์ เพื่อเช็กว่าจำคำศัพท์นั้นได้หรือไม่
            ทำให้การเรียนรู้มีประสิทธิภาพและไม่น่าเบื่ออีกต่อไป
          </h1>
        </div>
      </div>
    </div>
  );
}
