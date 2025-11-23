const SectionHead = ({ title, subtitle }) => {
  return (
    <div className="bg-primary text-center py-20">
      <h2 className="text-4xl font-bold text-secondary">{title}</h2>
      <p className="text-white font-semibold mt-2">{subtitle}</p>
    </div>
  );
};

export default SectionHead;
