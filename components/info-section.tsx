interface InfoSectionProps {
    items: { title: string; description: string }[]
}

export function InfoSection({ items }: InfoSectionProps) {
    return (
        <section className="py-12 px-4 md:px-8 lg:px-16">
            <div className="max-w-7xl mx-auto">
                <div className="rounded-3xl px-8 py-12 md:px-12 md:py-16">
                    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                        {items.map((item, index) => (
                            <div key={index}>
                                <h3 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h3>
                                <p className="leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}