// This site's own SpaceDash blocks: each homepage section, with its heading and intro.
// What a section lists (organisations, offerings, events...) comes from their own files.
(function () {
  var text = (name, label) => ({ name: name, label: label, widget: "string", required: false });
  var long = (name, label) => ({ name: name, label: label, widget: "text", required: false });
  var level = { name: "sectionLevel", label: "Heading size", widget: "select", options: [{ label: "Page title", value: "1" }, { label: "Section", value: "2" }], default: "2" };
  var section = (file, label) => ({ id: file, label: label, file: "sections/" + file, summary: "sectionTitle", fields: [text("sectionTitle", "Heading"), long("sectionText", "Intro"), level] });

  var blocks = [
    { id: "hero", label: "Opening with the year gear", file: "sections/hero", summary: "heroTitle", fields: [text("heroTitle", "Heading"), long("heroText", "Intro")] },
    section("checkins", "Sunday check-ins"),
    section("projects", "Projects"),
    section("network", "Network members"),
    section("offerings", "Offerings"),
    section("supporters", "Sponsors and partners"),
    section("gatherings", "Events"),
    section("awareness", "Awareness days"),
    section("chainferences", "Chainferences"),
    section("about", "Our story"),
    section("involved", "Get involved and forms"),
  ];

  var VALUE = '"(?:[^"\\\\]|\\\\.)*"';

  blocks.forEach(function (b) {
    var names = b.fields.map(function (f) { return f.name; });
    var include = '{% include "partials/' + b.file + '.njk" %}';
    var sets = names.length ? "(?:{%\\s*set\\s+(?:" + names.join("|") + ")\\s*=\\s*" + VALUE + "\\s*%}\\s*\\n?)*" : "";
    var booleans = b.fields.filter(function (f) { return f.widget === "boolean"; }).map(function (f) { return f.name; });

    window.CMS.registerEditorComponent({
      id: "site-" + b.id,
      label: b.label,
      fields: b.fields,
      collapsed: true,
      summary: b.summary ? "{{fields." + b.summary + "}}" : undefined,
      pattern: new RegExp("^" + sets + '{%\\s*include\\s+"partials/' + b.file + '\\.njk"\\s*%}'),
      fromBlock: function (match) {
        var data = {};
        var re = /{%\s*set\s+(\w+)\s*=\s*("(?:[^"\\]|\\.)*")\s*%}/g;
        var m;
        while ((m = re.exec(match[0]))) data[m[1]] = JSON.parse(m[2]);
        booleans.forEach(function (k) { data[k] = data[k] === "yes"; });
        return data;
      },
      toBlock: function (data) {
        var lines = names.map(function (k) {
          var v = data[k];
          if (booleans.indexOf(k) > -1) v = v ? "yes" : "no";
          return "{% set " + k + " = " + JSON.stringify(String(v == null ? "" : v)) + " %}";
        });
        return lines.concat(include).join("\n");
      },
      toPreview: function () { return "<strong>" + b.label + "</strong>"; },
    });
  });
})();
