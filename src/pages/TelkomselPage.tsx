import { useState } from 'react'
import { ChevronDown, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Indonesian Flag SVG Component
const IndonesianFlag = () => (
  <svg width="24" height="16" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="8" fill="#E50021" />
    <rect y="8" width="24" height="8" fill="white" />
  </svg>
)

// US Flag SVG Component
const USFlag = () => (
  <svg width="24" height="16" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#B22234" />
    <rect y="1.23" width="24" height="1.23" fill="white" />
    <rect y="3.69" width="24" height="1.23" fill="white" />
    <rect y="6.15" width="24" height="1.23" fill="white" />
    <rect y="8.62" width="24" height="1.23" fill="white" />
    <rect y="11.08" width="24" height="1.23" fill="white" />
    <rect y="13.54" width="24" height="1.23" fill="white" />
    <rect width="9.6" height="8.62" fill="#3C3B6E" />
  </svg>
)

// Video Card Component
const VideoCard = ({
  title,
  subtitle,
  hasPlayIcon = true,
}: {
  title: string
  subtitle: string
  hasPlayIcon?: boolean
}) => (
  <div className="w-[190px] h-[332px] bg-white rounded-[20px] shadow-md overflow-hidden group cursor-pointer">
    {/* Image placeholder */}
    <div className="w-full h-[220px] bg-gradient-to-br from-gray-200 to-gray-300 relative">
      {hasPlayIcon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 bg-white/90 rounded-md flex items-center justify-center group-hover:bg-white transition-colors">
            <Play className="w-5 h-5 text-gray-800 fill-current ml-0.5" />
          </div>
        </div>
      )}
    </div>
    {/* Content */}
    <div className="p-4 flex flex-col gap-1">
      <p className="text-sm font-medium text-gray-900 line-clamp-2">{title}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  </div>
)

// Filter Item Component
const FilterItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex items-center gap-2">
    <RadioGroupItem
      value={value}
      id={value}
      className="w-6 h-6 border-gray-300 data-[state=checked]:border-[#e3242b] data-[state=checked]:text-[#e3242b]"
    />
    <label htmlFor={value} className="text-sm text-gray-700 cursor-pointer">
      {label}
    </label>
  </div>
)

export default function TelkomselPage() {
  const [language, setLanguage] = useState('id')
  const [sortBy, setSortBy] = useState('terbaru')
  const [filterValue, setFilterValue] = useState('trending')

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Top Navigation */}
      <div className="flex flex-col pt-3 px-[100px] bg-[#f9f9f9]">
        <div className="flex justify-between items-center h-9">
          {/* Left Nav */}
          <div className="flex items-center gap-8">
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
              Personal
            </span>
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
              Business
            </span>
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
              ABOUT US
            </span>
          </div>

          {/* Right Nav */}
          <div className="flex items-center gap-16">
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">
              Temukan Kami
            </span>

            {/* Language Selector */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLanguage('id')}
                className={`flex items-center gap-2 px-2 py-1 rounded transition-colors ${
                  language === 'id' ? 'bg-gray-100' : 'hover:bg-gray-100'
                }`}
              >
                <IndonesianFlag />
                <span className="text-sm font-medium">ID</span>
              </button>
              <div className="w-px h-4 bg-gray-300" />
              <button
                onClick={() => setLanguage('en')}
                className={`flex items-center gap-2 px-2 py-1 rounded transition-colors ${
                  language === 'en' ? 'bg-gray-100' : 'hover:bg-gray-100'
                }`}
              >
                <USFlag />
                <span className="text-sm text-gray-500">EN</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex flex-col w-full border-b border-gray-200">
        <div className="flex flex-row justify-between items-center px-[100px] h-20 bg-white">
          {/* Logo */}
          <div className="text-2xl font-bold text-[#e3242b]">Telkomsel</div>

          {/* Menu Container */}
          <div className="flex items-center gap-8">
            {/* Dropdown Menus */}
            {['Indihome', 'Promo', 'Produk', 'Digital', 'Bantuan'].map((item) => (
              <button
                key={item}
                className="flex items-center gap-2 h-12 px-2 text-gray-700 hover:text-[#e3242b] transition-colors"
              >
                <span className="text-sm font-medium">{item}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            ))}

            {/* Search & User Icons */}
            <div className="flex items-center gap-4 ml-4">
              <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
              <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M20 21a8 8 0 1 0-16 0" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#cccfd3]" />

      {/* Main Content */}
      <div className="flex flex-col gap-8 py-10 px-[100px]">
        {/* Header Section */}
        <div className="flex flex-col gap-10">
          <div className="w-[186px] h-[6px] bg-[#ed0226]" />
          <h1 className="text-3xl font-semibold text-gray-900">Trending Saat Ini</h1>
        </div>

        {/* Content Grid */}
        <div className="flex gap-8">
          {/* Left: Filter Section */}
          <div className="flex flex-col gap-4 w-[270px]">
            {/* Sort Dropdown */}
            <div className="flex flex-col w-full">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-12 px-6 rounded-2xl border-[#dfe2e7] bg-white">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="terbaru">Sort by: Terbaru</SelectItem>
                  <SelectItem value="populer">Sort by: Populer</SelectItem>
                  <SelectItem value="terlama">Sort by: Terlama</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Filter Group */}
            <div className="flex flex-col gap-6 p-6 border border-[#dfe2e7] rounded-2xl">
              <RadioGroup value={filterValue} onValueChange={setFilterValue}>
                <FilterItem value="trending" label="Trending Saat Ini" />
                <FilterItem value="terbaru" label="Terbaru" />
                <FilterItem value="promo" label="Promo" />
                <FilterItem value="event" label="Event" />
                <FilterItem value="berita" label="Berita" />
              </RadioGroup>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button className="w-full h-10 bg-[#e3242b] hover:bg-[#c91c23] text-white rounded-xl">
                Apply
              </Button>
              <Button
                variant="outline"
                className="w-full h-10 border-[#dfe2e7] text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Center: Video Cards */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <VideoCard
                title="Langkah Mudah Daftar eSIM"
                subtitle="eSIM Telkomsel"
              />
              <VideoCard title="OPPO Reno 5" subtitle="Device Bundling" />
              <VideoCard title="OPPO Reno 5" subtitle="Device Bundling" />
            </div>
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="px-8 h-10 border-[#e3242b] text-[#e3242b] hover:bg-red-50 rounded-xl"
              >
                Lihat Lebih Banyak
              </Button>
            </div>
          </div>

          {/* Right: Advertisement Section */}
          <div className="w-[310px] flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-400">Iklan</span>
              <span className="text-sm font-medium text-gray-700">
                MiiTel - VoIP senaikan sales 2.5X
              </span>
            </div>

            {/* Video Ad Container */}
            <div className="w-[300px] h-[271px] bg-[#8c99ac] rounded-xl relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[70px] h-[71px] bg-[#e50021]/80 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#e50021]/90 transition-colors">
                  <div className="w-[21px] h-[25px] bg-white rounded flex items-center justify-center">
                    <Play className="w-4 h-4 text-[#e50021] fill-current ml-0.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="outline"
              className="w-full h-10 border-[#dfe2e7] text-gray-700 hover:bg-gray-50 rounded-xl"
            >
              Cek Selengkapnya
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
