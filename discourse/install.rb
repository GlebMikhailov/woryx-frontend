# Executed inside the local Discourse container.
require "base64"

colors = {
  primary: "f6f1f3", secondary: "100e12", tertiary: "ff70bb",
  quaternary: "00cdab", header_background: "181319", header_primary: "f6f1f3",
  highlight: "704460", selected: "392132", hover: "261c27",
  danger: "ff7887", success: "00cdab", love: "ff70bb"
}
icon = File.binread(File.join(__dir__, "../public/icons/woryx-iris.svg"))
scss = File.read(File.join(__dir__, "common.scss")).gsub("__IRIS__", Base64.strict_encode64(icon))

Theme.transaction do
  palette = ColorScheme.find_by(name: "Woryx") ||
    ColorScheme.create_from_base(name: "Woryx", colors: colors)
  palette.colors.each do |color|
    hex = colors[color.name.to_sym]
    color.update!(hex: hex) if hex && hex != color.hex
  end

  theme = Theme.find_or_initialize_by(name: "Woryx", component: false)
  theme.user_id ||= Discourse.system_user.id
  theme.color_scheme = palette
  theme.set_field(target: :common, name: "scss", value: scss)
  theme.save!
  theme.set_default! unless theme.default?
  puts "Woryx theme ##{theme.id} applied"
end
