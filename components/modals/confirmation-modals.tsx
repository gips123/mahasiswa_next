"use client";

import React, { useEffect } from "react";
import Image from "next/image";

type ModalType = "danger" | "warning" | "info" | "success";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  type?: ModalType;
  isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Konfirmasi",
  cancelText = "Batal",
  type = "info",
  isLoading = false,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getButtonStyles = () => {
    switch (type) {
      case "danger":
        return "bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white";
      case "warning":
        return "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400 text-white";
      case "success":
        return "bg-green-600 hover:bg-green-700 focus:ring-green-500 text-white";
      case "info":
      default:
        return "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 text-white";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity" 
        onClick={!isLoading ? onClose : undefined}
      />
      
      {/* Modal */}
      <div className="relative z-50 w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-center align-middle shadow-xl transition-all">
        <div className="flex justify-start items-start border-b border-gray-200 pb-3 px-6 -mx-6 mb-7">
            <span>Confirmation</span>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4">
          <Image
            src="/validation/29.svg" 
            alt="Confirmation illustration" 
            width={100}
            height={100}
            className="w-52 h-52 object-contain mx-auto"
          />
          
          <div className="flex-1 mt-2 text-center">
            <h3 className="text-xl font-semibold leading-6 text-gray-900">
              {title}
            </h3>
            <div className="mt-2">
              <p className="text-sm text-gray-500">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 border-t border-gray-200 pt-4 px-6 -mx-6">
          <button
            type="button"
            className="inline-flex w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 sm:w-auto"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`inline-flex w-full rounded-lg border border-transparent px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 sm:w-auto ${getButtonStyles()}`}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Memproses..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
