const Ping = () => {
  return (
    <div className="relative">
      <div className="absolute -left-4 -top-1">
        <span className="flex size-[11px]">
          <span className="absolute inline-flex bg-primary w-full h-full rounded-full animate-ping opacity-75"></span>
          <span className="relative bg-primary inline-flex rounded-full size-[11px]"></span>
        </span>
      </div>
    </div>
  );
};

export default Ping;
