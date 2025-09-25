export const statusLabels: Record<string, string> = {
  approved: "Утверждено",
  pending: "Ожидает",
  in_progress: "В процессе",
};

export const statusStyles: Record<string, React.CSSProperties> = {
  approved: {
    backgroundColor: "rgb(240, 253, 244)",
    borderColor: "rgb(0, 201, 80)",
  },
  pending: {
    backgroundColor: "rgb(255, 251, 235)",
    borderColor: "#fac053",
  },
  in_progress: {
    backgroundColor: "rgb(240, 249, 255)",
    borderColor: "rgb(59, 130, 246)",
  },
};
