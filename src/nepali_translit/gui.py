# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
"""Optional CustomTkinter desktop interface."""
try:
    import customtkinter as ctk
except ImportError as exc:
    raise SystemExit("Install optional GUI dependencies: pip install nepali-translit[gui]") from exc
from . import __author__,__version__,translit
class App(ctk.CTk):
    def __init__(self):
        super().__init__(); self.title("Nepali Translit"); self.geometry("760x560")
        self.grid_columnconfigure(0,weight=1); self.grid_rowconfigure(1,weight=1); self.grid_rowconfigure(3,weight=1)
        self.mode=ctk.StringVar(value="lenient")
        ctk.CTkLabel(self,text="Roman Nepali").grid(row=0,column=0,padx=16,pady=(16,4),sticky="w")
        self.source=ctk.CTkTextbox(self,height=130); self.source.grid(row=1,column=0,padx=16,pady=4,sticky="nsew")
        bar=ctk.CTkFrame(self); bar.grid(row=2,column=0,padx=16,pady=8,sticky="ew")
        ctk.CTkOptionMenu(bar,values=["lenient","strict"],variable=self.mode,command=lambda _:self.convert()).pack(side="left",padx=8,pady=8)
        ctk.CTkButton(bar,text="Convert / रूपान्तरण",command=self.convert).pack(side="left",padx=8)
        ctk.CTkButton(bar,text="Copy",command=self.copy).pack(side="left",padx=8)
        self.output=ctk.CTkTextbox(self,height=130); self.output.grid(row=3,column=0,padx=16,pady=4,sticky="nsew")
        ctk.CTkButton(self,text="About",command=self.about).grid(row=4,column=0,pady=8)
        ctk.CTkLabel(self,text=f"Created by {__author__}").grid(row=5,column=0,pady=(0,12))
        self.source.bind("<KeyRelease>",lambda _:self.convert())
    def convert(self):
        self.output.delete("1.0","end"); self.output.insert("1.0",translit(self.source.get("1.0","end-1c"),mode=self.mode.get()))
    def copy(self):
        self.clipboard_clear(); self.clipboard_append(self.output.get("1.0","end-1c"))
    def about(self):
        import tkinter.messagebox as messagebox
        messagebox.showinfo("About",f"Nepali Translit {__version__}\n{__author__}")
def main(): App().mainloop()
if __name__=="__main__": main()
